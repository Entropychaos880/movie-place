import React from 'react';
import { Flex, Spin, Switch } from 'antd';
const Spinner = () => {
  const [auto, setAuto] = React.useState(false);
  const [percent, setPercent] = React.useState(-50);
  const timerRef = React.useRef(null);
  React.useEffect(() => {
    timerRef.current = setTimeout(() => {
      setPercent(v => {
        const nextPercent = v + 5;
        return nextPercent > 150 ? -50 : nextPercent;
      });
    }, 100);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [percent]);
  const mergedPercent = auto ? 'auto' : percent;
  return (
    <Flex align="center" gap="medium" justify='center'>
     
    
      <Spin percent={mergedPercent} />
   
    </Flex>
  );
};

export default Spinner;