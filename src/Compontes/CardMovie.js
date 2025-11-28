import Card from 'react-bootstrap/Card';
import Rating from '@mui/material/Rating';
import { useState } from 'react';


const CardMovie=({el})=>{
    const [showMore, setShowMore] = useState( false )

    return(
       <Card style={{ width: '18rem' }}>
      <Card.Img style={{width:"287px", height:"407px"}} variant="top" src={el.posterURL} />
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text>
            {
                showMore ? el.description : el.description.substr(0,70)
            }
            <button className={showMore ?"showLess" :"showMore"} onClick={()=> setShowMore(!showMore)}>{showMore ? "Show Less" : "Show More"}</button>
      
        </Card.Text>
        <Rating name="read-only" value={el.rating} readOnly />
        {el.rating}
      </Card.Body>
    </Card>
    )
}

export default CardMovie