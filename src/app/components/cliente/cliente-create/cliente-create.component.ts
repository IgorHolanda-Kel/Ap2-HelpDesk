/*
  cliente-create.component.ts
  Componente para cadastro de novos clientes.
  - Valida formulário reativo e adiciona prefixo `ROLE_` nos perfis antes de enviar.
  - Fornece mensagens de feedback via `ToastrService`.
*/
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente'; 
import { ClienteService } from 'src/app/services/cliente.service'; 

@Component({
  selector: 'app-cliente-create',
  templateUrl: './cliente-create.component.html',
  styleUrls: ['./cliente-create.component.css']
})
export class ClienteCreateComponent implements OnInit {

  perfisDisponiveis: string[] = ['CLIENTE']; 

  formGroup: FormGroup; 

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder
  ) { 
    this.formGroup = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      // CPF deve ter 11 dígitos
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]], 
      email: ['', [Validators.required, Validators.email]],
      // Senha deve ter no mínimo 6 caracteres
      senha: ['', [Validators.required, Validators.minLength(6)]],
      // Definindo 'CLIENTE' como perfil padrão.
      perfis: [['CLIENTE'], Validators.required] 
    });
  }

  ngOnInit(): void { }

  create(): void {
    if (this.formGroup.valid) {
      const clienteData = this.formGroup.value as Cliente;
      
      // 🚀 CORREÇÃO CRUCIAL: Adiciona o prefixo ROLE_ exigido pelo Spring Security.
      if (clienteData.perfis && clienteData.perfis.length > 0) {
        clienteData.perfis = clienteData.perfis.map((p: string) => `ROLE_${p.toUpperCase()}`);
      }
      
      this.service.create(clienteData).subscribe({
        next: () => {
          this.toast.success('Cliente cadastrado com sucesso!', 'Cadastro');
          this.router.navigate(['nav/clientes']);
        },
        error: (ex) => {
          console.error('ERRO RETORNADO PELO BACKEND:', ex);
          this.toast.error(ex.error.error || 'Erro desconhecido ao cadastrar.', 'Erro no Cadastro');
        }
      });
    } else {
      this.toast.warning('Preencha todos os campos corretamente!', 'Validação');
    }
  }

  // Método auxiliar para manipular a seleção de perfis (checkboxes)
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfil));
    } else {
      this.formGroup.get('perfis')?.setValue([...perfis, perfil]);
    }
  }
  
  // Verifica se o checkbox de um perfil deve estar marcado
  isPerfilSelected(perfil: string): boolean {
    const perfisSelecionados: string[] = this.formGroup.get('perfis')?.value || [];
    return perfisSelecionados.includes(perfil);
  }
  
  getEmailErrorMessage(): string {
    const emailControl = this.formGroup.get('email');
    
    // 1. Verifica se o campo é válido ou se ainda não foi tocado
    if (!emailControl || emailControl.valid || emailControl.untouched) {
        return '';
    }

    // 2. Verifica se o erro é de formatação (@)
    if (emailControl.errors?.['email']) {
        return 'E-mail inválido (formato incorreto)';
    }

    // 3. Verifica se o erro é de campo obrigatório (required)
    if (emailControl.errors?.['required']) {
        return 'O campo e-mail é obrigatório';
    }

    // Retorna uma mensagem genérica se houver outro erro
    return 'Erro no campo E-mail.';
}
  
  // Getters para validação no template
  get nome(): AbstractControl | null { return this.formGroup.get('nome'); }
  get cpf(): AbstractControl | null { return this.formGroup.get('cpf'); }
  get email(): AbstractControl | null { return this.formGroup.get('email'); }
  get senha(): AbstractControl | null { return this.formGroup.get('senha'); }
  get perfisControl(): AbstractControl | null { return this.formGroup.get('perfis'); }
}