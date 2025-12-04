/*
  tecnico-update.component.ts
  Componente para edição de dados de um técnico existente.
  - Busca o técnico pelo ID da rota e preenche o formulário reativo para atualização.
  - A senha é opcional na atualização; só é enviada ao backend se alterada.
*/
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';

@Component({
  selector: 'app-tecnico-update',
  templateUrl: './tecnico-update.component.html',
  styleUrls: ['./tecnico-update.component.css']
})
export class TecnicoUpdateComponent implements OnInit {

  // Objeto que armazena os dados do técnico (incluindo o ID)
  tecnico: Tecnico = {
    id: undefined,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  }

  // Formulário reativo
  formGroup: FormGroup;

  // Lista de perfis disponíveis
  perfis: string[] = ['CLIENTE', 'TECNICO']; 

  constructor(
    private service: TecnicoService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute, // Para obter o ID da URL
    private fb: FormBuilder 
  ) {
    // Inicialização do formulário reativo com validações
    this.formGroup = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(14)]], 
      email: ['', [Validators.required, Validators.email]],
      // Senha é opcional na atualização, mas se preenchida, deve ser validada.
      senha: ['', [Validators.minLength(6)]], 
      perfis: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    // 1. Obtém o ID da URL
    this.tecnico.id = this.route.snapshot.params['id'];
    
    // 2. Busca o técnico pelo ID e preenche o formulário
    this.findById();
  }

  findById(): void {
    if (this.tecnico.id !== undefined) {
        this.service.findById(this.tecnico.id).subscribe(
            (response) => {
                this.tecnico = response;
                // Preenche o formulário com os dados existentes
                this.formGroup.patchValue({
                    nome: this.tecnico.nome,
                    cpf: this.tecnico.cpf,
                    email: this.tecnico.email,
                    perfis: this.tecnico.perfis,
                    // Senha não é preenchida por segurança (deve ser alterada explicitamente)
                });
            },
            (ex) => {
                this.toast.error(ex.error.error, 'Erro ao buscar Técnico');
                this.router.navigate(['nav/tecnicos']);
            }
        );
    }
  }

  // Método de atualização
  update() {
    if (!this.formGroup.valid) {
      this.toast.warning('Formulário inválido. Verifique os campos.');
      return;
    }

    // Mapeia os valores do formulário para o objeto tecnico
    // Mantém o ID e a data de criação originais
    const formValues = this.formGroup.value;
    
    this.tecnico.nome = formValues.nome;
    this.tecnico.cpf = formValues.cpf;
    this.tecnico.email = formValues.email;
    this.tecnico.perfis = formValues.perfis;
    
    // Atualiza a senha SOMENTE se um novo valor foi fornecido no formulário
    if (formValues.senha) {
      this.tecnico.senha = formValues.senha;
    }

    this.service.update(this.tecnico).subscribe(
      () => {
        this.toast.success('Técnico atualizado com sucesso!', 'Atualização');
        this.router.navigate(['nav/tecnicos']);
      },
      (ex) => {
        this.toast.error(ex.error.error, 'Erro na Atualização');
      }
    );
  }

  // Getters e métodos auxiliares (iguais ao create, exceto a senha opcional)
  get nome(): AbstractControl | null { return this.formGroup.get('nome'); }
  get cpf(): AbstractControl | null { return this.formGroup.get('cpf'); }
  get email(): AbstractControl | null { return this.formGroup.get('email'); }
  get senha(): AbstractControl | null { return this.formGroup.get('senha'); }
  get perfisControl(): AbstractControl | null { return this.formGroup.get('perfis'); }

  addPerfil(perfil: string) {
    const currentPerfisArray = this.perfisControl?.value || [];
    const index = currentPerfisArray.indexOf(perfil);

    if (index === -1) {
      this.perfisControl?.setValue([...currentPerfisArray, perfil]);
    } else {
      this.perfisControl?.setValue(currentPerfisArray.filter((p: string) => p !== perfil));
    }
  }

  isPerfilSelected(perfil: string): boolean {
    return this.perfisControl?.value?.includes(perfil);
  }

  cancelar(): void {
    this.router.navigate(['nav/tecnicos']);
  }
}