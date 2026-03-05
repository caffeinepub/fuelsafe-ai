import AccessControl "./authorization/access-control";
import MixinAuthorization "./authorization/MixinAuthorization";

persistent actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query func ping() : async Text {
    "ok"
  };
};
