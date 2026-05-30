import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { VeiculoService } from '../../services/veiculo.service';
import { Veiculo } from '../../models/veiculo';

@Component({
  selector: 'app-veiculo-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <div class="card-header">
        <span class="card-icon">{{ veiculoParaEditar ? '✏️' : '➕' }}</span>
        <h2 class="card-title">
          {{ veiculoParaEditar ? 'Editar Veículo' : 'Cadastrar Veículo' }}
        </h2>
      </div>

      <form #veiculoForm="ngForm" (ngSubmit)="onSubmit(veiculoForm)" novalidate>

        <div class="form-grid">
          <!-- Marca -->
          <div class="form-group">
            <label for="marca">Marca</label>
            <input
              id="marca"
              name="marca"
              type="text"
              [(ngModel)]="form.marca"
              required
              #marcaCtrl="ngModel"
              placeholder="Ex: Toyota" />
            @if (marcaCtrl.invalid && marcaCtrl.touched) {
              <span class="field-error">Marca é obrigatória.</span>
            }
          </div>

          <!-- Modelo -->
          <div class="form-group">
            <label for="modelo">Modelo</label>
            <input
              id="modelo"
              name="modelo"
              type="text"
              [(ngModel)]="form.modelo"
              required
              #modeloCtrl="ngModel"
              placeholder="Ex: Corolla" />
            @if (modeloCtrl.invalid && modeloCtrl.touched) {
              <span class="field-error">Modelo é obrigatório.</span>
            }
          </div>

          <!-- Ano -->
          <div class="form-group">
            <label for="ano">Ano</label>
            <input
              id="ano"
              name="ano"
              type="number"
              [(ngModel)]="form.ano"
              required
              min="1900"
              #anoCtrl="ngModel"
              placeholder="Ex: 2022" />
            @if (anoCtrl.invalid && anoCtrl.touched) {
              <span class="field-error">Informe um ano válido (mín. 1900).</span>
            }
          </div>

          <!-- Preço -->
          <div class="form-group">
            <label for="preco">Preço (R$)</label>
            <input
              id="preco"
              name="preco"
              type="number"
              [(ngModel)]="form.preco"
              required
              min="0"
              #precoCtrl="ngModel"
              placeholder="Ex: 125000" />
            @if (precoCtrl.invalid && precoCtrl.touched) {
              <span class="field-error">Informe um preço válido (mín. 0).</span>
            }
          </div>

          <!-- Disponível -->
          <div class="form-group checkbox-group">
            <label for="disponivel" class="checkbox-label">
              <input
                id="disponivel"
                name="disponivel"
                type="checkbox"
                [(ngModel)]="form.disponivel"
                class="checkbox-input" />
              <span class="checkbox-custom"></span>
              Disponível para venda
            </label>
          </div>
        </div>

        <!-- Mensagens de feedback -->
        @if (mensagemSucesso) {
          <div class="alert alert-success">✅ {{ mensagemSucesso }}</div>
        }
        @if (mensagemErro) {
          <div class="alert alert-error">❌ {{ mensagemErro }}</div>
        }

        <!-- Ações do formulário -->
        <div class="form-actions">
          @if (veiculoParaEditar) {
            <button type="button" id="btn-cancelar" class="btn btn-secondary" (click)="cancelarEdicao()">
              Cancelar
            </button>
          }
          <button
            type="submit"
            id="btn-salvar"
            class="btn btn-save"
            [disabled]="salvando">
            @if (salvando) {
              <span class="spinner"></span> Salvando...
            } @else {
              {{ veiculoParaEditar ? '💾 Atualizar' : '✅ Cadastrar' }}
            }
          </button>
        </div>

      </form>
    </div>
  `,
  styles: [`
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1.75rem;
      box-shadow: var(--shadow);
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .card-icon { font-size: 1.3rem; }

    .card-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem 1.25rem;
    }

    .form-group { display: flex; flex-direction: column; }

    .field-error {
      margin-top: 0.3rem;
      font-size: 0.78rem;
      color: var(--red);
      font-weight: 500;
    }

    /* Checkbox customizado */
    .checkbox-group { justify-content: flex-end; }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text);
      text-transform: none;
      letter-spacing: 0;
      padding-top: 1.6rem;
      user-select: none;
    }

    .checkbox-input {
      display: none;
    }

    .checkbox-custom {
      width: 20px;
      height: 20px;
      border: 2px solid var(--border);
      border-radius: 5px;
      background: var(--surface-light);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }

    .checkbox-input:checked + .checkbox-custom {
      background: var(--primary);
      border-color: var(--primary);
    }

    .checkbox-input:checked + .checkbox-custom::after {
      content: '✓';
      color: white;
      font-size: 0.75rem;
      font-weight: 900;
    }

    /* Alerts */
    .alert {
      margin-top: 1rem;
      padding: 0.75rem 1rem;
      border-radius: var(--radius);
      font-size: 0.9rem;
      font-weight: 500;
    }

    .alert-success {
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid rgba(34, 197, 94, 0.3);
      color: var(--green);
    }

    .alert-error {
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: var(--red);
    }

    /* Buttons */
    .form-actions {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
      margin-top: 1.25rem;
    }

    .btn {
      padding: 0.6rem 1.4rem;
      font-size: 0.9rem;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }

    .btn-save {
      background: linear-gradient(135deg, var(--green), var(--green-dark));
      color: #fff;
      box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
    }

    .btn-save:hover:not(:disabled) {
      box-shadow: 0 6px 18px rgba(34, 197, 94, 0.45);
      transform: translateY(-1px);
    }

    .btn-save:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: var(--surface-light);
      color: var(--text-muted);
      border: 1px solid var(--border);
    }

    .btn-secondary:hover {
      background: var(--border);
      color: var(--text);
    }

    /* Spinner */
    .spinner {
      display: inline-block;
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255,255,255,0.4);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }
  `],
})
export class VeiculoFormComponent implements OnChanges {
  private readonly veiculoService = inject(VeiculoService);
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() veiculoParaEditar: Veiculo | null = null;
  @Output() veiculoSalvo = new EventEmitter<void>();

  form: Omit<Veiculo, 'id'> = {
    marca: '',
    modelo: '',
    ano: new Date().getFullYear(),
    preco: 0,
    disponivel: true,
  };

  salvando = false;
  mensagemSucesso = '';
  mensagemErro = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['veiculoParaEditar'] && this.veiculoParaEditar) {
      const { id, ...rest } = this.veiculoParaEditar;
      this.form = { ...rest };
      this.limparMensagens();
    }
  }

  onSubmit(formRef: any): void {
    if (formRef.invalid) {
      formRef.form.markAllAsTouched();
      return;
    }

    this.salvando = true;
    this.limparMensagens();

    if (this.veiculoParaEditar) {
      const veiculoAtualizado: Veiculo = { id: this.veiculoParaEditar.id, ...this.form };
      this.veiculoService.atualizar(this.veiculoParaEditar.id, veiculoAtualizado).subscribe({
        next: () => {
          this.mensagemSucesso = 'Veículo atualizado com sucesso!';
          this.salvando = false;
          this.cdr.markForCheck();
          this.veiculoSalvo.emit();
          this.resetar(formRef);
        },
        error: () => {
          this.mensagemErro = 'Erro ao atualizar o veículo. Tente novamente.';
          this.salvando = false;
          this.cdr.markForCheck();
        },
      });
    } else {
      this.veiculoService.criar(this.form).subscribe({
        next: () => {
          this.mensagemSucesso = 'Veículo cadastrado com sucesso!';
          this.salvando = false;
          this.cdr.markForCheck();
          this.veiculoSalvo.emit();
          this.resetar(formRef);
        },
        error: () => {
          this.mensagemErro = 'Erro ao cadastrar o veículo. Tente novamente.';
          this.salvando = false;
          this.cdr.markForCheck();
        },
      });
    }
  }

  cancelarEdicao(): void {
    this.veiculoSalvo.emit();
  }

  private resetar(formRef: any): void {
    setTimeout(() => {
      this.form = {
        marca: '',
        modelo: '',
        ano: new Date().getFullYear(),
        preco: 0,
        disponivel: true,
      };
      formRef.resetForm(this.form);
      setTimeout(() => this.limparMensagens(), 3000);
    }, 100);
  }

  private limparMensagens(): void {
    this.mensagemSucesso = '';
    this.mensagemErro = '';
  }
}
