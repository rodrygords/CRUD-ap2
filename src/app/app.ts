import { Component, ViewChild } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { VeiculoFormComponent } from './components/veiculo-form/veiculo-form.component';
import { VeiculoListComponent } from './components/veiculo-list/veiculo-list.component';
import { Veiculo } from './models/veiculo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, VeiculoFormComponent, VeiculoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild(VeiculoListComponent) listaRef!: VeiculoListComponent;

  veiculoEmEdicao: Veiculo | null = null;

  iniciarEdicao(veiculo: Veiculo): void {
    this.veiculoEmEdicao = { ...veiculo };
  }

  aoSalvar(): void {
    this.veiculoEmEdicao = null;
    this.listaRef.carregarVeiculos();
  }
}
