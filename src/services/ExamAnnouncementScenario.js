import { runIntegrationTest, TEST_SCENARIO } from './IntegrationScenario.js'

export { TEST_SCENARIO, FLOW_STEP_LABELS, runIntegrationTest }

export function runExamAnnouncementScenario() {
  return runIntegrationTest()
}
