import { Component } from '@angular/core';
import { FormBuilder ,FormGroup} from '@angular/forms';
import { Cidade } from '../cidades';

@Component({
  selector: 'app-cidade-component',
  standalone: false,
  templateUrl: './cidade-component.html',
  styleUrl: './cidade-component.css'
})
export class CidadeComponent {

  cidades: Cidade[] = [];
  FormGroupCidade: FormGroup;

  constructor(private formBuilder: FormBuilder) {

    this.FormGroupCidade = formBuilder.group({
      id: [''],
      name: [''],
      state: [''],
      population: [''],
      region: ['']
    });

  }
  cadastrar() {
    const cidade: Cidade = this.FormGroupCidade.value;
    this.cidades.push(cidade);
    this.FormGroupCidade.reset();
  }
}
