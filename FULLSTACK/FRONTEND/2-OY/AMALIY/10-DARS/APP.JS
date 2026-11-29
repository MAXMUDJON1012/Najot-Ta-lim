let matem = {
  //   floor: () => {
  //     if (float > 0) {
  //       let qoldiq = ((float * 10) % 10) / 10;
  //       return float - qoldiq;
  //     } else {
  //       let down = float - qoldiq + 1;
  //       return down * -1;
  //     }
  //   },

  //   ceil: (float) => {
  //     if (float > 0) {
  //       let qoldiq = ((float * 10) % 10) / 10;
  //       return float - qoldiq + 1;
  //     } else {
  //       let down = float - qoldiq;
  //       return down;
  //     }
  //   },
  round: (float) => {
    if (float > 0) {
      let qoldiq = (float * 10) % 10;
      if (qoldiq > 5) {
        return float - qoldiq / 10 + 1;
      } else {
        return float - qoldiq / 10;
      }
    } else {
      let qoldiq = (float * 10) % 10;
      if (qoldiq > 5) {
        return float - qoldiq / 10 + 1;
      } else {
        if (qoldiq <= -0.5) {
          return float - qoldiq / 10 - 1;
        } else {
          return float - qoldiq / 10;
        }
      }
    }
  },
};
console.log(matem.round(-1.1));
