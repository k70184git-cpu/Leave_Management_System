import { Leave_Management_SystemTemplatePage } from './app.po';

describe('Leave_Management_System App', function () {
    let page: Leave_Management_SystemTemplatePage;

    beforeEach(() => {
        page = new Leave_Management_SystemTemplatePage();
    });

    it('should display message saying app works', () => {
        page.navigateTo();
        expect(page.getParagraphText()).toEqual('app works!');
    });
});
