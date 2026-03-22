import CardItem from './CardItem';
import userautumImg from '../../assets/images/Autum.jpeg';
import userdeepImg from '../../assets/images/Deep dream.jpg';
import userendImg from '../../assets/images/End-of-the-summer-day.jpeg';
import userfallImg from '../../assets/images/fall color.webp';
import classes from './CardList.module.css';
export default function CardList(){
    return (
        <div className={classes.listContainer}>
            <CardItem 
                name="John Doe" 
                autumImg={userautumImg} 
                location="Kathmandu,Nepal" 
                email="john12@gmail.com" 
                experience="2 years"
                role="Frontend Developer"
            />
            <CardItem 
                name="Jane Doe" 
                autumImg={userdeepImg} 
                location="Lalitpur, Nepal" 
                email="jane21@gmail.com" 
                experience="3 years"
                role="Backend Developer"
            />
            <CardItem 
                name="Alice Smith" 
                autumImg={userendImg} 
                location="Bhaktapur, Nepal" 
                email="alice23@gmail.com" 
                experience="1 years"
                role="Graphic Designer"
            />
            <CardItem 
                name="Bob Johnson" 
                autumImg={userfallImg} 
                location="Chitwan, Nepal" 
                email="bob16@gmail.com" 
                experience="5 years"
                role="Software Developer"
            />
        </div>
    );
}