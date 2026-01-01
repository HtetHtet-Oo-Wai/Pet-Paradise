import { provideRouter } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './signup/signup.component';
import { PostComponent } from './post/post.component'; // Add this
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { UserProfileComponent } from './user-profile/user-profile.component';

export const appConfig = {
  providers: [
    provideRouter([
      { path: '', redirectTo: '/login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent }, 
      { path: 'signup', component: SignUpComponent },
      { path: 'userProfile', component: UserProfileComponent },  // Profile Page
      { path: 'post', component: PostComponent },  // Post Page
    ]),
    provideHttpClient(),
    provideAnimations(),
  ],
};







