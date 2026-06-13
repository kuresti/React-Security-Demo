/*******************************
 * Simple app structure to 
 * demonstrate best code practices
 * for security in React. Authorization
 * Demo and Xss demo
 *******************************/

import XssDemo from "../frontend/securityDemos/XssDemo";
import AuthorizationDemo from "/frontend/securityDemos/AuthorizationDemo";

function App() {
  return (
    <div>
      <AuthorizationDemo />

      <hr />

      <XssDemo />
    </div>
  );
}
export default App;
