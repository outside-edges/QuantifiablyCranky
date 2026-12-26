import { AppShell, Group} from "@mantine/core";
// import qc_logo from "../../assets/qc_logo.svg"
import qc_logo2 from "../../assets/qc_logo2.svg"


export function AppHeader() {

  return (
    <AppShell.Header className="app-header">
      <Group className="app-header-content" justify="space-between">
          <img src={qc_logo2} width="360"></img>
      </Group>
    </AppShell.Header>
  )

}