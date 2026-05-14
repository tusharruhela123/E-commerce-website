# E-Commerce Wevsite 

## Some Other Instolletion points 
1. Use tailwindcss 
- install tailwindscss with vite 
- use all installation rules  chect the website 

2. Create Navbar
- import Link 
- install -- npm install react-icons            ///     icons lana ka lya     ///// website  ----> React icons 
- import NavLink and create Navlink functionalities 

                             
##                              Create signin or signup page 
----   create signin page     ////   using third party application  ///   website ---> clark.com
--- signin the website 
--- create application
--- chose react option
--- install in tarminal -- cammand => npm install @clerk/clerk-react
---- create .env file in root and paste the code
---  copy the path in main.jsx
---  import  ClerkProvider in main.jsx file
--- copy the path in navbar.jsx 
--- import   SignedIn, SignedOut, SignInButton, SignUpButton, UserButton in navbar.jsx


- create location folder
install axios  ---- npm i axios
create function for current location 
access current location function in navbar using props  



3. create pages folder
- About page file
- Home page file
- Product Page file
- Contact page file
- Cart page file   

##                           Home page 

### Carousal file
- create Carousel file in components folder
- import the Carousel file in home page 
- create contextApi folder in src  and create DataContext file in ContextApi folder
-  Note:- contextApi ka through data fatch karka isa store karka rakhanga or isa jha use karna hai wha use context ka through use karnga 
-  DataContext file mai ContextApi use kranga 
       Context Create → Provider Wrap → useContext 
=   Context create kranga  createContext ka through 
----- axios ka through api ko get kranga, try-catch ka priyog bhi kranga 
=   DataContext.provider mai {children} kop wrap karta hai
=   main.jsx file mai DataProvider sa App ko rape karna hai
- carousel file mai fatchAllProduct ko useContext ka through lakar aayanga 

# carousal file mai carousal banayanga 
- carousal banana ka lya react slick website ka priyog kranga 
-- sabsa phala iss camand ko run karanga, command :- npm install react-slick --save 
-- iska bad iss command ko run kranga, command :- npm install slick-carousel --save
-- kuch command bhi import karni hai carousal file mai jaisa ki
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
-- var sattings nam ka function banayanga 
-- slider ko copy kara paste kranga or import bhi kranga 

### Category File
- create Category file in components folder
-  useContext ki jagha hum ek Custom hook create kranga jo data layaga 
   custom hook hum DataContext file mai getdata ka naam sa create kranga

###  MidBanner file 
icons lana ka lya command- npm install lucide-react  


###                          Product Page





4. Install react router dom 
-  command - npm i react-router-dom
-  import BrowserRouter in main .jsx file

5. import Routes and Route in App.jsx file 


###  Footer File 
- footer file ka code ko app.jsx file mai import karna hoga 



