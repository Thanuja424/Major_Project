import { test, expect} from '@playwright/test';
import { DateTime } from 'luxon';
import { NavigationPage } from '../Pages/First_test.ts';
import { navLocators } from '../Locators/First_Navigate.ts';
import { CourseraHome } from '../Pages/Second_test.ts';
import { CampusPage } from '../Pages/Third_test.ts';

test.describe('Coursera Automation Suite', () => {
    let timestamp: string;
    let i=1;
    // Hook: Runs once before the entire suite
    test.beforeAll(async ({ browser }) => {
        timestamp = DateTime.now().toFormat('yyyy-MM-dd_HH-mm-ss');
        console.log(`>>> Starting Suite: ${timestamp}`);
    });
    test.beforeEach(async ({ browser }) => {
        console.log(`>>> Test: ${i} Started.`);
    });

    // Hook: Closes the context after EACH test to ensure no data leaks
    test.afterEach(async () => {
        console.log(`>>> Test: ${i} Done closed.`);
        i++
    });

    test('Test 1:Searching and Extracting Details', { tag: '@search' }, async ({ page }) => {
        const navigation = new NavigationPage(page);

        await navigation.searchCourse('web development');
        await navigation.applyFilter(navLocators.languageDropdown, 'English');
        await navigation.applyFilter(navLocators.levelDropdown, 'Beginner');
        
        // Note: Using waitForTimeout is generally discouraged; 
        // consider waiting for a specific locator instead for better stability.
        await page.waitForTimeout(3000); 
        await navigation.getCourseDetails();
    });

    test('Test 2:Extract Language and Level counts', { tag: '@extract' }, async ({ page }) => {
        const home = new CourseraHome(page);
        const search = new CourseraHome(page);

        await home.goto();
        
        await home.search('Language Learning');

        const languages = await search.extractAllFilterCounts('Language');

        const levels = await search.extractAllFilterCounts('Level');

        console.log('Available Languages:', languages);
        console.log('Total No. Of Languages Available: ',languages.length);
        console.log('Available Levels:', levels);
        console.log('Total No. Of Levels Available: ',levels.length);
    });

    test('Test 3:Verify Coursera Campus Form Validation', { tag: '@form' }, async ({ page }) => {
        const campus = new CampusPage(page);
        await campus.navigate();

        // Sub-test: Invalid Email
        await test.step('Validate invalid email error', async () => {
            await campus.fillContactForm({
                firstName: 'Test',
                lastName: 'User',
                email: 'invalid-email@',
                phone: '1234567890',
                instType: 'University/4 Year College',
                instName: 'Test University',
                jobRole: 'Professor',
                dept: 'Teaching/Faculty/Research',
                needs: 'Get in touch with sales',
                learners: '101-500',
                country: 'India',
                state: 'Delhi'
            });
            await campus.submitForm();
            await campus.verifyEmailErrorVisible();
            await page.screenshot({ path: `./screenshots/InvalidEmail_${timestamp}.png` });
        });

        // Sub-test: Valid Submission
        await test.step('Validate successful form submission', async () => {
            await page.reload();
            await campus.fillContactForm({
                firstName: 'Ajay',
                lastName: 'Chand',
                email: 'ajay009@global.com',
                phone: '9876543210',
                instType: 'University/4 Year College',
                instName: 'Global University',
                jobRole: 'Professor',
                dept: 'Teaching/Faculty/Research',
                needs: 'Get in touch with sales',
                learners: '101-500',
                country: 'India',
                state: 'Delhi'
            });
            await campus.submitForm();
            await page.waitForTimeout(5000);
            await expect(page.getByText('Thank you', { exact: false })).toBeVisible();
            await page.screenshot({ path: `./screenshots/Successful_${timestamp}.png` });
        });

    });
});