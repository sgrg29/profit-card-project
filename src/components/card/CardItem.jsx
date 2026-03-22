import Card from './Card';
import classes from './CardItem.module.css';
//export default function CardItem(props){
export default function CardItem({
    name, 
    autumImg, 
    email, 
    location, 
    experience,
    role,
}){
    //console.log(props);
    return(
        <Card>
        
            <div className={classes.header}>
                <img className={classes.avatar} src={autumImg} alt='profile avatar'/>
                
                <div className={classes.userInfo}>
                    <h2 className={classes.name}>{name}</h2>
                    <p className={classes.role}>{role}</p>
                </div>
            </div>
            <div className={classes.details}>
                <div className={classes.detailItem}>
                <span className={classes.label}>Email:</span>
                <span>{email}</span>
                </div>
                <div className={classes.detailItem}>
                    <span className={classes.label}>Location:</span>
                    <span>{location}</span>
                </div>
                <div className={classes.detailItem}>
                    <span className={classes.label}>Experience:</span>
                    <span>{experience}</span>
                </div>
            </div>
            <button className={classes.button}>View More</button>
        </Card>
        
    );
}