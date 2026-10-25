import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Icon from '../components/common/Icon';

export default function NotFound() {
  return <Card className="not-found"><p className="eyebrow">A LITTLE OFF THE BEATEN PATH</p><span className="not-found-number">404</span><h1>This street leads nowhere.</h1><p>The page you’re looking for isn’t here. Let’s head back to the neighborhood.</p><Link className="btn btn-primary" to="/"><Icon name="home" size={17} />Back to home</Link></Card>;
}
