import { Component, inject } from '@angular/core';
import { AgendaStateService } from '../../services/agenda-state.service';

@Component({
  selector: 'app-speakers-form',
  standalone: true,
  templateUrl: './speakers-form.component.html',
})
export class SpeakersFormComponent {
  readonly state = inject(AgendaStateService);
  get spks() { return this.state.spks(); }
  get noEvaluations() { return !!this.state.meeting().noEvaluations; }
  setNoEvaluations(value: boolean) { this.state.updateMeeting({ noEvaluations: value }); }
  add() { this.state.addSpeaker(); }
  remove(id: number) { this.state.removeSpeaker(id); }
  update(id: number, field: string, value: any) { this.state.updateSpeaker(id, field as any, value); }
}
