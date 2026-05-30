import { ChangeDetectorRef, Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VeiculoService } from '../../services/veiculo.service';
import { Veiculo } from '../../models/veiculo';

@Component({
  selector: 'app-veiculo-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <div class="card-header-left">
          <span class="card-icon">📋</span>
          <h2 class="card-title">Frota Cadastrada</h2>
        </div>
        <span class="record-count">
          @if (!carregando) {
            {{ veiculos.length }} veículo(s)
          }
        </span>
      </div>

      <!-- Estado: Carregando -->
      @if (carregando) {
        <div class="state-box">
          <div class="loading-spinner"></div>
          <p class="state-text">Carregando veículos...</p>
        </div>
      }

      <!-- Estado: Erro -->
      @if (!carregando && erroAoCarregar) {
        <div class="state-box">
          <span class="state-icon">⚠️</span>
          <p class="state-text">Falha ao carregar os dados. Verifique se o JSON Server está em execução.</p>
          <button id="btn-tentar-novamente" class="btn btn-secondary" (click)="carregarVeiculos()">
            Tentar novamente
          </button>
        </div>
      }

      <!-- Estado: Vazio -->
      @if (!carregando && !erroAoCarregar && veiculos.length === 0) {
        <div class="state-box">
          <span class="state-icon">🚗</span>
          <p class="state-text">Nenhum veículo cadastrado ainda.</p>
          <p class="state-sub">Use o formulário acima para adicionar seu primeiro veículo.</p>
        </div>
      }

      <!-- Tabela com dados -->
      @if (!carregando && !erroAoCarregar && veiculos.length > 0) {
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Ano</th>
                <th>Preço</th>
                <th>Disponível</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              @for (veiculo of veiculos; track veiculo.id; let i = $index) {
                <tr>
                  <td class="cell-id">{{ i + 1 }}</td>
                  <td><strong>{{ veiculo.marca }}</strong></td>
                  <td>{{ veiculo.modelo }}</td>
                  <td>{{ veiculo.ano }}</td>
                  <td class="cell-preco">{{ veiculo.preco | currency:'BRL':'symbol':'1.2-2' }}</td>
                  <td>
                    @if (veiculo.disponivel) {
                      <span class="badge badge-green">Disponível</span>
                    } @else {
                      <span class="badge badge-red">Indisponível</span>
                    }
                  </td>
                  <td>
                    <div class="actions">
                      <button
                        [id]="'btn-editar-' + veiculo.id"
                        class="btn btn-edit"
                        title="Editar"
                        (click)="editarVeiculo(veiculo)">
                        ✏️ Editar
                      </button>
                      <button
                        [id]="'btn-excluir-' + veiculo.id"
                        class="btn btn-delete"
                        title="Excluir"
                        [disabled]="excluindoId === veiculo.id"
                        (click)="confirmarExclusao(veiculo)">
                        @if (excluindoId === veiculo.id) {
                          <span class="spinner-sm"></span>
                        } @else {
                          🗑️ Excluir
                        }
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styles: [`
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: var(--shadow);
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 1.75rem;
      border-bottom: 1px solid var(--border);
      background: var(--surface-light);
    }

    .card-header-left {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .card-icon { font-size: 1.2rem; }

    .card-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text);
    }

    .record-count {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--primary);
      background: rgba(108, 99, 255, 0.12);
      padding: 0.2rem 0.7rem;
      border-radius: 20px;
    }

    /* Estados */
    .state-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 1.5rem;
      gap: 0.6rem;
      text-align: center;
    }

    .state-icon { font-size: 2.5rem; opacity: 0.5; }

    .state-text {
      font-size: 0.95rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .state-sub {
      font-size: 0.83rem;
      color: var(--text-muted);
      opacity: 0.7;
    }

    /* Loading spinner */
    .loading-spinner {
      width: 38px;
      height: 38px;
      border: 3px solid var(--border);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 0.5rem;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    /* Table */
    .table-wrapper {
      overflow-x: auto;
    }

    .cell-id {
      color: var(--text-muted);
      font-size: 0.82rem;
      font-weight: 600;
    }

    .cell-preco {
      font-weight: 700;
      color: var(--primary);
    }

    /* Action buttons */
    .actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .btn {
      padding: 0.38rem 0.85rem;
      font-size: 0.8rem;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      white-space: nowrap;
    }

    .btn-edit {
      background: linear-gradient(135deg, #3b82f6, #2563eb);
      color: #fff;
      box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
    }

    .btn-edit:hover {
      box-shadow: 0 4px 14px rgba(59, 130, 246, 0.45);
      transform: translateY(-1px);
    }

    .btn-delete {
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: #fff;
      box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);
    }

    .btn-delete:hover:not(:disabled) {
      box-shadow: 0 4px 14px rgba(239, 68, 68, 0.45);
      transform: translateY(-1px);
    }

    .btn-delete:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-secondary {
      margin-top: 0.5rem;
      background: var(--surface-light);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 0.5rem 1.2rem;
    }

    .btn-secondary:hover { background: var(--border); }

    /* Spinner small */
    .spinner-sm {
      display: inline-block;
      width: 12px;
      height: 12px;
      border: 2px solid rgba(255,255,255,0.4);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
  `],
})
export class VeiculoListComponent implements OnInit {
  private readonly veiculoService = inject(VeiculoService);
  private readonly cdr = inject(ChangeDetectorRef);

  @Output() editarSolicitado = new EventEmitter<Veiculo>();

  veiculos: Veiculo[] = [];
  carregando = false;
  erroAoCarregar = false;
  excluindoId: string | number | null = null;

  ngOnInit(): void {
    this.carregarVeiculos();
  }

  carregarVeiculos(): void {
    this.carregando = true;
    this.erroAoCarregar = false;
    this.cdr.markForCheck();

    this.veiculoService.listar().subscribe({
      next: (dados) => {
        this.veiculos = dados;
        this.carregando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.erroAoCarregar = true;
        this.carregando = false;
        this.cdr.markForCheck();
      },
    });
  }

  editarVeiculo(veiculo: Veiculo): void {
    this.editarSolicitado.emit(veiculo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  confirmarExclusao(veiculo: Veiculo): void {
    const confirmado = window.confirm(
      `Deseja realmente excluir o veículo "${veiculo.marca} ${veiculo.modelo} (${veiculo.ano})"?\n\nEsta ação não pode ser desfeita.`
    );

    if (!confirmado) return;

    this.excluindoId = veiculo.id;
    this.cdr.markForCheck();

    this.veiculoService.excluir(veiculo.id).subscribe({
      next: () => {
        this.veiculos = this.veiculos.filter((v) => v.id !== veiculo.id);
        this.excluindoId = null;
        this.cdr.markForCheck();
      },
      error: () => {
        alert('Erro ao excluir o veículo. Tente novamente.');
        this.excluindoId = null;
        this.cdr.markForCheck();
      },
    });
  }
}
