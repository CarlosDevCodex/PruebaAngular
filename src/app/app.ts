import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Testimonial } from './testimonial/testimonial';


@Component({
  selector: 'app-root',
  imports: [Header,Footer,Testimonial],
  templateUrl: './app.html',
  styleUrl: './app.css',
  })
export class App {
  protected title = 'Tech';
  nombre:string =  "carlos";
  precio:number = 5 ;
  imgSnoopy:String="https://static.wikia.nocookie.net/peanuts/images/7/78/Image.jpg/revision/latest?cb=20140327193535&path-prefix=es";


  getFecha():string{

   return  new Date().toDateString();
  }
}
