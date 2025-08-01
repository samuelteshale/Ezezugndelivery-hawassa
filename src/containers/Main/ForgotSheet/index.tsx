import { View, StyleSheet } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import PagerView from 'react-native-pager-view';
import ConfirmSheet from './ConfirmSheet';
import PasswordSheet from './PasswordSheet';
// import { useUserStore } from '../../../stores/userStore';
import { useRequest } from '../../../hooks/useRequest';
import Colors from '../../../style/Colors';
import EmailSheet from './EmailSheet';


const ForgotSheet = ({ onComplete }) => {
  const pager = useRef();
  const forgotReq = useRequest();
  const resetReq = useRequest();
  const loginReq = useRequest();
  // const { setUser } = useUserStore(({ setUser }) => ({ setUser }));

  const [forgotInfo, setForgotInfo] = useState({
    username: '',
  });
  const [confirmInfo, setConfirmInfo] = useState({
    otp: '',
  });
  const [passwordInfo, setPasswordInfo] = useState({
    newPass: '',
    confirmPass: '',
  });

  const onLogin = () => {
    // loginReq.doRequest(
    //   login$({
    //     username: forgotInfo?.username,
    //     password: passwordInfo?.newPass,
    //   }),
    // );
  };

  const onForget = () => {
    pager.current.setPage(1);
    // forgotReq.doRequest(
    //   forgotPass$({
    //     username: forgotInfo.username,
    //   }),
    // );
  };

  useEffect(() => {
    let mounted = true;
    if (mounted && forgotReq.isSuccess) {
      pager.current.setPage(1);
    }
    return () => {
      mounted = false;
    };
  }, [forgotReq.isSuccess]);

  const onConfirm = () => {
    pager.current.setPage(2);
  };

  const onReset = () => {
    // resetReq.doRequest(
    //   resetPass$({
    //     username: forgotInfo.username,
    //     otpcode: confirmInfo.otp,
    //     password: passwordInfo?.newPass,
    //   }),
    // );
  };

  useEffect(() => {
    // let mounted = true;
    // if (mounted && resetReq.isSuccess) {
    //   onLogin();
    // }
    // return () => {
    //   mounted = false;
    // };
  }, [resetReq.isSuccess]);

  useEffect(() => {
    // let mounted = true;
    // if (mounted && loginReq.isSuccess) {
    //   setUser(loginReq.response);
    //   onComplete();
    // }
    // return () => {
    //   mounted = false;
    // };
  }, [loginReq.isSuccess]);

  return (
    <View style={style.container}>
      <PagerView style={{ flex: 1 }} scrollEnabled={false} ref={pager} initialPage={0}>
        <EmailSheet
          key={0}
          onForget={onForget}
          info={forgotInfo}
          setInfo={setForgotInfo}
          loading={forgotReq.isLoading}
        />
        <ConfirmSheet key={2} onConfirm={onConfirm} info={confirmInfo} setInfo={setConfirmInfo} />
        <PasswordSheet
          key={3}
          onReset={onReset}
          info={passwordInfo}
          setInfo={setPasswordInfo}
          loading={resetReq.isLoading || loginReq.isLoading}
        />
      </PagerView>
    </View>
  );
};

const style = StyleSheet.create({
  container: { flex: 1 },
  closeButton: {
    alignSelf: 'flex-end',
    elevation: 5,
    backgroundColor: Colors.WHITE,
    padding: 8,
    marginRight: 16,
    marginTop: 10,
    borderRadius: 100,
  },
});
export default ForgotSheet;
