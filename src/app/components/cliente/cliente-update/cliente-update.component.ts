/*
  cliente-update.component.ts
  Componente para edição de dados de um cliente.
  - Carrega cliente por ID, preenche o formulário e reaplica `ROLE_` nos perfis antes de enviar.
  - A senha é opcional e não é preenchida por segurança.
*/
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-cliente-update',
  templateUrl: './cliente-update.component.html',
  styleUrls: ['./cliente-update.component.css']
})
export class ClienteUpdateComponent implements OnInit {

  perfisDisponiveis: string[] = ['ADMIN', 'CLIENTE', 'TECNICO'];
  formGroup: FormGroup;

  // Objeto cliente que será carregado do backend
  cliente: Cliente = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  };

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder,
    // Usado para obter o ID da URL
    private route: ActivatedRoute
  ) {
    this.formGroup = this.fb.group({
      id: [''], // O ID será preenchido após a busca
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      email: ['', [Validators.required, Validators.email]],
      // Senha é opcional na atualização, por isso removemos o Validators.required
      senha: [''], 
      perfis: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    // Pega o ID da rota como string
    const idString = this.route.snapshot.paramMap.get('id');
    
    if (idString) {
        // 1. CONVERSÃO CRUCIAL: Converte a string (ou null) em number
        this.cliente.id = Number(idString); 
    } else {
        // Lida com o caso em que o ID está ausente (embora improvável se a rota for seguida corretamente)
        this.cliente.id = null;
    }
    
    // 2. Carrega os dados do cliente
    this.findById();
}

  findById(): void {
    this.service.findById(this.cliente.id).subscribe({
      next: (resposta) => {
        // 3. Preenche o objeto local (cliente)
        this.cliente = resposta;
        
        // 4. Preenche o FormGroup com os dados do cliente
        this.formGroup.patchValue({
          id: this.cliente.id,
          nome: this.cliente.nome,
          cpf: this.cliente.cpf,
          email: this.cliente.email,
          // Não preenche a senha por segurança!
          perfis: this.cliente.perfis.map(p => p.replace('ROLE_', '')) // Remove ROLE_ para exibir no checkbox
        });

      },
      error: (ex) => {
        this.toast.error(ex.error.error, 'Erro');
        this.router.navigate(['nav/clientes']);
      }
    });
  }

  update(): void {
    if (this.formGroup.valid) {
      const clienteData = this.formGroup.value as Cliente;
      
      // 🚀 CORREÇÃO CRUCIAL: Adiciona o prefixo ROLE_ novamente antes de enviar ao backend
      if (clienteData.perfis && clienteData.perfis.length > 0) {
        clienteData.perfis = clienteData.perfis.map((p: string) => `ROLE_${p.toUpperCase()}`);
      }
      
      this.service.update(clienteData).subscribe({
        next: () => {
          this.toast.success('Cliente atualizado com sucesso!', 'Atualização');
          this.router.navigate(['nav/clientes']);
        },
        error: (ex) => {
          console.error('ERRO RETORNADO PELO BACKEND:', ex);
          this.toast.error(ex.error.error || 'Erro desconhecido ao atualizar.', 'Erro na Atualização');
        }
      });
    } else {
      this.toast.warning('Preencha todos os campos corretamente!', 'Validação');
    }
  }

  // Métodos auxiliares de controle de perfis (os mesmos do Create)
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfil));
    } else {
      this.formGroup.get('perfis')?.setValue([...perfis, perfil]);
    }
  }
  
  isPerfilSelected(perfil: string): boolean {
    const perfisSelecionados: string[] = this.formGroup.get('perfis')?.value || [];
    return perfisSelecionados.includes(perfil);
  }
  
  // Getters para validação no template (os mesmos do Create)
  get nome(): AbstractControl | null { return this.formGroup.get('nome'); }
  get cpf(): AbstractControl | null { return this.formGroup.get('cpf'); }
  get email(): AbstractControl | null { return this.formGroup.get('email'); }
  get senha(): AbstractControl | null { return this.formGroup.get('senha'); }
  get perfisControl(): AbstractControl | null { return this.formGroup.get('perfis'); }

  // Método de erro simplificado (o mesmo do Create)
  getEmailErrorMessage(): string {
      const emailControl = this.formGroup.get('email');
      if (!emailControl || emailControl.valid || emailControl.untouched) {
          return '';
      }
      if (emailControl.errors?.['email']) {
          return 'E-mail inválido (formato incorreto)';
      }
      if (emailControl.errors?.['required']) {
          return 'O campo e-mail é obrigatório';
      }
      return 'Erro no campo E-mail.';
  }
  cancelar(): void {
    this.router.navigate(['nav/clientes']);
  }

}