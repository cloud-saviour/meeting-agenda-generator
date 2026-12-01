import { Component, EventEmitter, Output, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { AgendaStateService } from '../../services/agenda-state.service';
import { AgendaItem } from '../../models/agenda.models';
import { isEvaluationItem } from '../../utils/agenda-evaluations';
import { RoleDefinitionService } from '../../../../core/services/role-definition.service';

@Component({
  selector: 'app-agenda-items',
  standalone: true,
  imports: [DragDropModule, NgClass],
  templateUrl: './agenda-items.component.html',
  styleUrl: './agenda-items.component.css',
})
export class AgendaItemsComponent {
  readonly state = inject(AgendaStateService);
  readonly roleDefs = inject(RoleDefinitionService);
  readonly activeRoles = this.roleDefs.activeMeetingRoles;
  readonly activeCommitteeRoles = this.roleDefs.activeCommitteeRoles;
  editMode = false;

  /** Bubbles up to the page controller, which pushes the lock into CheckinStateService for the current meeting. */
  @Output() roleOverrideChanged = new EventEmitter<{ roleId: string; overridden: boolean }>();

  get items() {
    return this.state.agItems();
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  drop(event: CdkDragDrop<AgendaItem[]>) {
    this.state.moveAgItem(event.previousIndex, event.currentIndex);
  }

  add(type: AgendaItem['type']) {
    this.state.addAgItem(type);
  }

  remove(id: number) {
    this.state.removeAgItem(id);
  }

  update(id: number, field: string, value: unknown) {
    this.state.updateAgItem(id, field, value);
  }

  updateDual(id: number, subIdx: 0 | 1, field: string, value: unknown) {
    this.state.updateDualSubItem(id, subIdx, field, value);
  }

  /** Picking a real role (or explicit "No role", value "") clears any custom
   * label — re-selecting the synthetic custom-label placeholder option itself
   * (value "__custom__") is a no-op. */
  onRoleChange(id: number, value: string) {
    if (value === '__custom__') return;
    this.state.updateAgItem(id, 'roleId', value);
    this.state.updateAgItem(id, 'customRoleLabel', null);
  }

  onDualRoleChange(id: number, subIdx: 0 | 1, value: string) {
    if (value === '__custom__') return;
    this.state.updateDualSubItem(id, subIdx, 'roleId', value);
    this.state.updateDualSubItem(id, subIdx, 'customRoleLabel', null);
  }

  /** Only roles claimable at check-in can be overridden — committee/custom rows have nothing to lock there. */
  isCheckinRole(roleId: string): boolean {
    return this.activeRoles().some((r) => r.id === roleId);
  }

  isOverridden(roleId: string): boolean {
    return this.state.overriddenRoles().has(roleId);
  }

  toggleOverride(roleId: string, overridden: boolean) {
    this.state.setRoleOverridden(roleId, overridden);
    this.roleOverrideChanged.emit({ roleId, overridden });
  }

  typeBadge(type: string): string {
    const map: Record<string, string> = {
      row: 'row', dual: 'dual', speakers: 'tbl', evaluators: 'tbl', recess: 'break', notes: 'notes',
    };
    return map[type] ?? type;
  }

  /** True when "No speech evaluations" is on and this item is one it hides from the printed agenda. */
  isHidden(item: AgendaItem): boolean {
    return !!this.state.meeting().noEvaluations && isEvaluationItem(item);
  }

  typeClass(type: string): string {
    const map: Record<string, string> = {
      dual: 'bg-primary-subtle', speakers: 'bg-info-subtle', evaluators: 'bg-info-subtle',
      recess: 'bg-success-subtle', notes: 'bg-warning-subtle',
    };
    return map[type] ?? '';
  }

  badgeClass(type: string): string {
    const map: Record<string, string> = {
      row: 'bg-secondary', dual: 'bg-primary', speakers: 'bg-info', evaluators: 'bg-info',
      recess: 'bg-success', notes: 'bg-warning text-dark',
    };
    return map[type] ?? 'bg-secondary';
  }
}
