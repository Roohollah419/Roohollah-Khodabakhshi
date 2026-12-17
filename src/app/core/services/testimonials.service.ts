import { Injectable } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Testimonial, TestimonialsContent } from '../models/testimonials.models';

@Injectable({
  providedIn: 'root'
})
export class TestimonialsService {

  /**
   * Fetches Testimonials content data (heading and subheading)
   * @returns TestimonialsContent object
   */
  fetchTestimonialsContent(): TestimonialsContent {
    return {
      heading: 'LINKEDIN RECOMMENDATIONS',
      subheading: 'What colleagues say about working with me'
    };
  }

  /**
   * Fetches all testimonials data
   * @returns Array of Testimonial objects
   */
  fetchTestimonials(): Testimonial[] {
    return [
      {
        id: 'masoud-imani',
        name: 'Masoud Imani',
        role: 'Digital Product Designer',
        relationship: 'Worked with Roohollah on the same team',
        date: 'February 2022',
        testimonialText: 'I worked with Roohollah for a year. It is a lot of fun working with him. Because he is both very funny and hard working. I learned a lot while working with him, and most of all, his hard work was very important to me. Roohollah works very well and is always learning and improving himself. He welcomes the problems that come to him and thinks of different solutions to solve that problem.',
        initials: 'MI',
        ariaLabel: 'LinkedIn recommendation from Masoud Imani, Digital Product Designer',
        socialLinks: {
          linkedin: 'https://www.linkedin.com/in/masoudimani/'
        }
      }
    ];
  }

  /**
   * Fetches carousel configuration options for testimonials display
   * @returns OwlOptions configuration object
   */
  fetchCarouselOptions(): OwlOptions {
    const multiple = this.fetchTestimonials().length > 1;
    return {
      loop: multiple,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: multiple,
      navSpeed: 700,
      navText: ['<i class="bi bi-chevron-left"></i>', '<i class="bi bi-chevron-right"></i>'],
      autoplay: multiple,
      autoplayTimeout: 6000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
          margin: 0
        }
      },
      nav: multiple
    };
  }
}
