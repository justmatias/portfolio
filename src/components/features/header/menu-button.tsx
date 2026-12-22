import { Button } from '@/components/ui/button';
import { HamburgerMenuIcon, Cross2Icon } from '@radix-ui/react-icons';

interface MenuButtonProps {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MenuButton: React.FC<MenuButtonProps> = ({ show, setShow }) => {
  return (
    <Button
      className={show ? 'text-primary md:hidden' : 'text-foreground md:hidden'}
      onClick={() => setShow((prev) => !prev)}
      variant='ghost'
      size='icon'
      aria-label={show ? 'Close menu' : 'Open menu'}
      aria-expanded={show}
    >
      {show ? (
        <Cross2Icon className='h-5 w-5' />
      ) : (
        <HamburgerMenuIcon className='h-5 w-5' />
      )}
    </Button>
  );
};
