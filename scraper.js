const puppeteer = require('puppeteer');

(async () => {
  try {
    // 1. Launch browser
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    // 2. Go to Internshala jobs page (example)
    await page.goto('https://internshala.com/internships', { waitUntil: 'networkidle2' });

    // 3. Wait for job listings to load
    await page.waitForSelector('.individual_internship'); // Adjust selector based on website

    // 4. Extract job details
    const jobs = await page.evaluate(() => {
      const jobElements = document.querySelectorAll('.individual_internship'); // job container
      const jobData = [];

      jobElements.forEach(job => {
        const title = job.querySelector('.profile')?.innerText || 'No Title';
        const company = job.querySelector('.company_name')?.innerText || 'No Company';
        jobData.push({ title, company });
      });

      return jobData;
    });

    // 5. Display scraped data
    console.log(jobs);

    // 6. Close browser
    await browser.close();
  } catch (error) {
    console.error('Error scraping jobs:', error);
  }
})();
