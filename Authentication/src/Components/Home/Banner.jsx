import Carousel from 'react-bootstrap/Carousel';
import Image from './Images/banner1.avif';

function Banner() {
  return (
    <Carousel>
      <Carousel.Item>
        <img src={Image} style={{width:"100%", objectFit:"cover", height:"600px"}} alt="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={Image} style={{width:"100%", objectFit:"cover", height:"600px"}} alt="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={Image} style={{width:"100%", objectFit:"cover", height:"600px"}} alt="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;