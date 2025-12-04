/*
  tecnico-create.component.ts
  Componente para cadastro de um novo técnico.
  - Mantém um formulário reativo com validações e mapeia perfis para o formato esperado pelo backend.
*/
import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { Tecnico } from "src/app/models/tecnico";
import { TecnicoService } from "src/app/services/tecnico.service";

@Component({
  selector: "app-tecnico-create",
  templateUrl: "./tecnico-create.component.html",
  styleUrls: ["./tecnico-create.component.css"],
})
export class TecnicoCreateComponent implements OnInit {
  // Propriedade para preenchimento do modelo. Perfil padrão alterado para TECNICO.
  tecnico: Tecnico = {
    id: null,
    nome: "",
    cpf: "",
    email: "",
    senha: "",
    perfis: ["TECNICO"], // ALTERADO: De 'CLIENTE' para 'TECNICO'
    dataCriacao: "",
  };

  perfis: string[] = ["ADMIN", "TECNICO"];

  formGroup: FormGroup;

  constructor(
    private service: TecnicoService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder
  ) {
    this.formGroup = this.fb.group({
      nome: ["", [Validators.required, Validators.minLength(3)]],
      // Mantive os validadores originais para diagnosticar o problema de máscara/pontuação
      cpf: [
        "",
        [
          Validators.required,
          Validators.minLength(11),
          Validators.maxLength(11),
        ],
      ],
      email: ["", [Validators.required, Validators.email]],
      senha: ["", [Validators.required, Validators.minLength(6)]],
      // O controle que armazena os perfis selecionados. Alterado para TECNICO.
      perfis: [["TECNICO"], Validators.required], // ALTERADO: De 'CLIENTE' para 'TECNICO'
    });
  }

  ngOnInit(): void {}

  create(): void {
    // 1. LOGS DE DIAGNÓSTICO
    console.log("Status do Formulário:", this.formGroup.status);
    console.log("Valores do Formulário:", this.formGroup.value);

    if (this.formGroup.valid) {
      // -----------------------------------------------------
      // ESTE BLOCO SÓ RODA SE O FORMULÁRIO ESTIVER 100% VÁLIDO
      // -----------------------------------------------------

      // **INÍCIO DA CORREÇÃO**

      // 1. Obter os valores atuais do formulário
      const tecnicoData = this.formGroup.value;

      // 2. Mapear os perfis para adicionar o prefixo 'ROLE_'
      if (tecnicoData.perfis && tecnicoData.perfis.length > 0) {
        tecnicoData.perfis = tecnicoData.perfis.map(
          (p: string) => `ROLE_${p.toUpperCase()}`
        );
      }

      // 3. Log para verificar o JSON enviado
      console.log("JSON ENVIADO APÓS CORREÇÃO:", tecnicoData);

      // **FIM DA CORREÇÃO**

      this.service.create(tecnicoData).subscribe(
        () => {
          // MUDANÇA: Agora envia 'tecnicoData'
          this.toast.success("Técnico cadastrado com sucesso!", "Cadastro");
          this.router.navigate(["nav/tecnicos"]);
        },
        (ex) => {
          // Se este bloco rodar, a falha é no backend (erro 4xx ou 5xx)
          console.error("ERRO RETORNADO PELO BACKEND:", ex);
          this.toast.error(
            ex.error.error || "Erro desconhecido ao cadastrar.",
            "Erro no Cadastro"
          );
        }
      );
    } else {
      // ... (código para formulário inválido)
      this.toast.warning("Preencha todos os campos corretamente!", "Validação"); // ...
    }
  }

  // Método auxiliar para adicionar/remover perfis
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get("perfis")?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup
        .get("perfis")
        ?.setValue(perfis.filter((p) => p !== perfil));
    } else {
      this.formGroup.get("perfis")?.setValue([...perfis, perfil]);
    }
  }

  // =======================================================
  // GETTERS
  // =======================================================

  get nome(): AbstractControl | null {
    return this.formGroup.get("nome");
  }

  get cpf(): AbstractControl | null {
    return this.formGroup.get("cpf");
  }

  get email(): AbstractControl | null {
    return this.formGroup.get("email");
  }

  get senha(): AbstractControl | null {
    return this.formGroup.get("senha");
  }

  get perfisControl(): AbstractControl | null {
    return this.formGroup.get("perfis");
  }

  isPerfilSelected(perfil: string): boolean {
    const perfisSelecionados: string[] =
      this.formGroup.get("perfis")?.value || [];
    return perfisSelecionados.includes(perfil);
  }
}
