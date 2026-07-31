import { cloneElement, useState, ReactElement, Children } from 'react';

const Button = ({style}: {style?: object}): ReactElement => (
  <button 
    style={{
      color: 'red',
      border: '1px solid red',
      ...style
    }}
  >
    I am button
  </button>
)

const Div = ({style}: {style?: object}): ReactElement => {
  return <div style={style}>I am div</div>
}

function getRandomColor(): string {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

export function withBackgroundColor<P extends { style?: object }>(
  WrappedComponent: ComponentType<P>
) {
  return function WithBackgroundColorComponent(props: P) {
    const [backgroundColor, setBackgroundColor] = useState('');

    const handleClick = () => setBackgroundColor(getRandomColor());

    return (
      <span onClick={handleClick}>
        <WrappedComponent
          {...props}
          style={{
            ...(props.style ?? {}),
            backgroundColor,
          }}
        />
      </span>
    );
  };
}

const ButtonWithBackground = withBackgroundColor(Button);
const DivWithBackground = withBackgroundColor(Div);

const MyHoc = () => {
  return (
    <div>
      <ButtonWithBackground style={{ padding: '100px' }} />
      <DivWithBackground />
    </div>
  )
}

export default MyHoc