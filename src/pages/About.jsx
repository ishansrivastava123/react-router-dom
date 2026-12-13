import { useLocation } from "react-router-dom"

const About = () => {
  const location = useLocation();
  console.log('location: ', location);
  
  return (
    <div>About</div>
  )
}

export default About