import OperatorCard from '../OperatorCard';
import atomLogo from '@assets/generated_images/ATOM_operator_logo_be765895.png';

export default function OperatorCardExample() {
  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
        <OperatorCard 
          name="ATOM" 
          logo={atomLogo}
          color="atom"
          onClick={() => console.log('ATOM selected')}
        />
        <OperatorCard 
          name="MPT" 
          logo={atomLogo} // Using placeholder for now
          color="mpt"
          onClick={() => console.log('MPT selected')}
        />
        <OperatorCard 
          name="MYTEL" 
          logo={atomLogo} // Using placeholder for now
          color="mytel"
          onClick={() => console.log('MYTEL selected')}
        />
        <OperatorCard 
          name="OOREDOO" 
          logo={atomLogo} // Using placeholder for now
          color="ooredoo"
          onClick={() => console.log('OOREDOO selected')}
        />
      </div>
    </div>
  );
}