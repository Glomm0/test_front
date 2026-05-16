export interface AvatarProps {
  url?: string;
  variant?: 'small'|'big'
}

export const Avatar = ({ url, variant='small' }: AvatarProps) => {
  return (
    <div className={`flex items-center justify-center min-w-[45px] ${variant==='big'? 'w-[60px] h-[60px]' : ''}`}>
      {url ? <img className={`rounded-full ${variant == 'big' ? 'w-14 h-14':'w-10 h-10'}`} src={url} width={variant == 'big' ? 60 : 45} height={variant == 'big' ? 60 : 45} alt="avatar" /> : 
      <div className={`rounded-full bg-gray-200 ${variant == 'big' ? 'w-14 h-14':'w-10 h-10'}`}></div>}
    </div>
  );
};
