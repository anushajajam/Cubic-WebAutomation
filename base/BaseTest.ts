import { test as baseTest, expect } from '@playwright/test';
import LoginPage from '../pages/common-pages/loginPage/LoginPage';
import QAAgLoginPage from '../pages/qa-ag-pages/loginPageWidget/LoginPage';
import QAHcLoginPage from '../pages/qa-hc-pages/loginPageWidget/LoginPage';
import RegistrationPage from '../pages/common-pages/registerPage/RegistrationPage';
import ForgotPasswordPage from '../pages/common-pages/forgotPasswordPage/ForgotPasswordPage';
import CreateJobRequestPage from '../pages/qa-hc-pages/createJobRequest/CreateJobRequestPage';
import CreateJobRequestPage_AG from '../pages/qa-ag-pages/CreateJobRequestPage';
import VoidUnvoidPage from '../pages/qa-hc-pages/voidUnvoidJobs/VoidUnVoidJobPage';
import AssignUnassignJobPage from '../pages/qa-hc-pages/assignUnassignJobs/AssignUnassignJobPage';
import Utils from '../utils/helpers';
import AcceptDeclinePage from '../pages/qa-hc-pages/acceptDeclineJobs/AcceptDeclinePage';
import JobWidgetPage from '../pages/qa-hc-pages/createJobPage_Widget/createJobPage';
import DatabaseConsumerPage from '../pages/qa-hc-pages/databaseConsumers/databaseConsumerPage';
import InterpretorCheckPage from '../pages/qa-hc-pages/interpretorChecks/InterpretorCheckPage';
import QAAgAcceptDeclinePage from '@pages/qa-ag-pages/acceptDeclineJobs/AcceptDeclinePage';
import JobAGWidgetPage from '@pages/qa-ag-pages/createJobWidget/createJobPage';
import ActualsCreatePage from '@pages/qa-hc-pages/actualsCreateJobs/ActualsCreatePage';
import CopyAndRepeatPages from 'pages/qa-hc-pages/copyAndRepeat/CopyAndRepeatPages';
import InterpreterPortalTabsPage from '@pages/qa-hc-pages/interpreterPortal/InterpreterPortalTabesPage';
import JobPopupPage from '@pages/qa-hc-pages/interpreterPortal/jobPopupPage';
import { CreateInterpreterPage } from '@pages/qa-hc-pages/databaseInterpreters/CreateInteroreterPage';
import { CreateLocationPage } from '@pages/qa-hc-pages/databaseLocation/createLocationPage';
import { CreateInterpreterPageAG } from '@pages/qa-ag-pages/databaseInterpreters/CreateInteroreterPage';
import voidUnvoidPage_AG from '@pages/qa-ag-pages/voidUnvoidJobs/voidUnvoidPage';
import {AdministrationDropDownPage} from '@pages/common-pages/administration/AdministrationDropDownPage'
import { MaintainUsersPage } from '@pages/common-pages/administration/maintainUsers/MaintainUsersPage';
import { MaintainLanguagePage } from '@pages/common-pages/administration/maintainLanguages/MaintainLanguagePage';
import { MaintainQualificationPage } from '@pages/common-pages/administration/maintainQualifications/MaintainQualificationPage';
import { MaintainTagPage } from '@pages/common-pages/administration/maintainTags/MaintainTagPage';
import { MaintainMessagePage } from '@pages/common-pages/administration/maintainMessages/MaintainMessagePage';
import { MaintainCustomFieldsPage } from '@pages/common-pages/administration/maintainCustomFields/MaintainCustomFieldsPage';
import { MaintainAdminDismissPage } from '@pages/common-pages/administration/maintainAdminDismiss/MaintainAdminDismissPage';
import { MaintainProvidersPage } from '@pages/common-pages/administration/maintainProviders/MaintainProvidersPage';
import { MaintainAutomationPage } from '@pages/common-pages/administration/maintainAutomation/MaintainAutomationPage';
import { MaintainCompanyPage } from '@pages/common-pages/administration/maintainCompany/MaintainCompanyPage';
import { MaintainJobTypesPage } from '@pages/common-pages/administration/maintainJobTypes/MaintainJobTypesPage';
import { MaintainPriorityRulePage } from '@pages/common-pages/administration/maintainPriorityRule/MaintainPriorityRulePage';
import { MaintainDropdownsPage } from '@pages/common-pages/administration/maintainDropdowns/MaintainDropdownsPage';
import { MaintainActivityRatesPage } from '@pages/common-pages/administration/maintainActivitiyRates/MaintainActivityRatesPage';
import { MaintainWidgetFormPage } from '@pages/common-pages/administration/maintainWidgetForm/MaintainWidgetFormPage';
import { ScheduledJobsPage } from '@pages/common-pages/dashboard/scheduledJobs/ScheduledJobsPage';
import { MaintainSmsTemplatePage } from '@pages/common-pages/administration/maintainSmsTemplates/MaintainSmsTemplatePage';
import { MaintainEmailTemplatePage } from '@pages/common-pages/administration/maintainEmailTemplates/MaintainEmailTemplatePage';
import { FiltersFunctionalityPage } from '@pages/common-pages/dashboard/filters/filtersFunctionalityPage';
import IrpCallsPage from '@pages/common-pages/irpCalls/IrpCallsPage';


// Define what fixtures we want available in our tests
export interface ITestFixtures {
  loginPage: LoginPage;
  qaAgLoginPage: QAAgLoginPage;
  qaHcLoginPage: QAHcLoginPage;
  registrationPage: RegistrationPage;
  forgotPasswordPage: ForgotPasswordPage;
  createJobRequestPage: CreateJobRequestPage;
  voidUnvoidPage: VoidUnvoidPage;
  voidUnvoidPage_AG: voidUnvoidPage_AG;
  assignUnassignJobPage: AssignUnassignJobPage;
  acceptDeclinePage: AcceptDeclinePage;
  utils: Utils;
  jobWidgetPage: JobWidgetPage;
  QAAgAcceptDeclinePage: QAAgAcceptDeclinePage;
  interpreterChecksPage: InterpretorCheckPage;
  JobAGWidgetPage: JobAGWidgetPage;
  actualsCreatePage: ActualsCreatePage;
  copyAndRepeatPages: CopyAndRepeatPages;
  interpreterPortalTabsPage: InterpreterPortalTabsPage;
  interpreterPortalJobPopupPage: JobPopupPage;
  createInterpreterPage: CreateInterpreterPage;
  createLocationPage: CreateLocationPage;
  createInterpreterPageAG: CreateInterpreterPageAG;
  databaseConsumerPage: DatabaseConsumerPage;
  createJobRequestPage_AG: CreateJobRequestPage_AG;

  // administration fixtures
  maintainUsersPage: MaintainUsersPage;
  maintainLanguagePage: MaintainLanguagePage;
  maintainQualificationPage: MaintainQualificationPage;
  maintainTagPage: MaintainTagPage;
  maintainMessagePage: MaintainMessagePage;
  maintainCustomFieldsPage: MaintainCustomFieldsPage;
  maintainAdminDismissPage: MaintainAdminDismissPage;
  maintainProvidersPage: MaintainProvidersPage;
  maintainDropdownsPage: MaintainDropdownsPage;
  maintainAutomationPage: MaintainAutomationPage;
  maintainCompanyPage: MaintainCompanyPage;
  maintainPriorityRulePage: MaintainPriorityRulePage;

  // dashboard fixtures
  scheduledJobsPage: ScheduledJobsPage;
  maintainJobTypesPage: MaintainJobTypesPage;
  maintainActivityRatesPage: MaintainActivityRatesPage;
  maintainWidgetFormPage: MaintainWidgetFormPage;
  filtersFunctionalityPage: FiltersFunctionalityPage;
  maintainSmsTemplatePage:MaintainSmsTemplatePage;
  maintainEmailTemplatePage: MaintainEmailTemplatePage;
  administrationDropDownPage:AdministrationDropDownPage;

  irpCallsPage:IrpCallsPage;
}

// Extend the base test with our custom fixtures
export const test = baseTest.extend<ITestFixtures>({
  loginPage: async ({ page }, use) => {
    // Clear stored job IDs at the start of each test to prevent conflicts
    Utils.clearStoredJobs();
    await use(new LoginPage(page));
  },

  qaAgLoginPage: async ({ page }, use) => {
    // QA-AG specific login page for widget testing
    Utils.clearStoredJobs();
    await use(new QAAgLoginPage(page));
  },

  qaHcLoginPage: async ({ page }, use) => {
    // QA-HC specific login page for widget testing
    Utils.clearStoredJobs();
    await use(new QAHcLoginPage(page));
  },

  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },

  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },

  createJobRequestPage: async ({ page }, use) => {
    await use(new CreateJobRequestPage(page));
  },

  voidUnvoidPage: async ({ page }, use) => {
    await use(new VoidUnvoidPage(page));
  },

  JobAGWidgetPage: async ({ page }, use) => {
    await use(new JobAGWidgetPage(page));
  },

  assignUnassignJobPage: async ({ page }, use) => {
    await use(new AssignUnassignJobPage(page));
  },

  acceptDeclinePage: async ({ page }, use) => {
    await use(new AcceptDeclinePage(page));
  },

  jobWidgetPage: async ({ page }, use) => {
    await use(new JobWidgetPage(page));
  },

  QAAgAcceptDeclinePage: async ({ page }, use) => {
    await use(new QAAgAcceptDeclinePage(page));
  },

  interpreterChecksPage: async ({ page }, use) => {
    await use(new InterpretorCheckPage(page));
  },

  actualsCreatePage: async ({ page }, use) => {
    await use(new ActualsCreatePage(page));
  },

  copyAndRepeatPages: async ({ page }, use) => {
    await use(new CopyAndRepeatPages(page));
  },

  interpreterPortalTabsPage: async ({ page }, use) => {
    await use(new InterpreterPortalTabsPage(page));
  },

  interpreterPortalJobPopupPage: async ({ page }, use) => {
    await use(new JobPopupPage(page));
  },

  createInterpreterPage: async ({ page }, use) => {
    await use(new CreateInterpreterPage(page));
  },

  createInterpreterPageAG: async ({ page }, use) => {
    await use(new CreateInterpreterPageAG(page));
  },

  databaseConsumerPage: async ({ page }, use) => {
    await use(new DatabaseConsumerPage(page));
  },

  createLocationPage: async ({ page }, use) => {
    await use(new CreateLocationPage(page));
  },

  createJobRequestPage_AG: async ({ page }, use) => {
    await use(new CreateJobRequestPage_AG(page));
  },

  voidUnvoidPage_AG: async ({ page }, use) => {
    await use(new voidUnvoidPage_AG(page));
  },

  administrationDropDownPage:async({page},use)=>{
    await use(new AdministrationDropDownPage(page));
  },

  maintainUsersPage: async ({ page }, use) => {
    await use(new MaintainUsersPage(page));
  },

  maintainLanguagePage: async ({ page }, use) => {
    await use(new MaintainLanguagePage(page));
  },

  maintainQualificationPage: async ({ page }, use) => {
    await use(new MaintainQualificationPage(page));
  },

  maintainTagPage: async ({ page }, use) => {
    await use(new MaintainTagPage(page));
  },

  maintainMessagePage: async ({ page }, use) => {
    await use(new MaintainMessagePage(page));
  },

  maintainCustomFieldsPage: async ({ page }, use) => {
    await use(new MaintainCustomFieldsPage(page));
  },

  maintainAdminDismissPage: async ({ page }, use) => {
    await use(new MaintainAdminDismissPage(page));
  },

  maintainProvidersPage: async ({ page }, use) => {
    await use(new MaintainProvidersPage(page));
  },

  maintainJobTypesPage: async ({ page }, use) => {
    await use(new MaintainJobTypesPage(page));
  },

  maintainPriorityRulePage: async ({ page }, use) => {
    await use(new MaintainPriorityRulePage(page));
  },

  maintainDropdownsPage: async ({ page }, use) => {
    await use(new MaintainDropdownsPage(page));
  },
  maintainAutomationPage: async ({ page }, use) => {
    await use(new MaintainAutomationPage(page));
  },

  maintainCompanyPage: async ({ page }, use) => {
    await use(new MaintainCompanyPage(page));
  },

  scheduledJobsPage: async ({ page }, use) => {
    await use(new ScheduledJobsPage(page));
  },

  maintainActivityRatesPage: async ({ page }, use) => {
    await use(new MaintainActivityRatesPage(page));
  },

  maintainWidgetFormPage: async ({ page }, use) => {
    await use(new MaintainWidgetFormPage(page));
  },

  maintainSmsTemplatePage: async ({ page }, use) => {
    await use(new MaintainSmsTemplatePage(page));
  },

  maintainEmailTemplatePage: async ({ page }, use) => {
    await use(new MaintainEmailTemplatePage(page));
  },

  filtersFunctionalityPage: async ({ page }, use) => {
    await use(new FiltersFunctionalityPage(page));
  },
  irpCallsPage: async ({ page }, use) => {
     await use(new IrpCallsPage(page));
  },
});

if (typeof process !== 'undefined') {
  process.on('beforeExit', () => {
    Utils.cleanupAfterTestSuite();
  });
}

export { expect };
