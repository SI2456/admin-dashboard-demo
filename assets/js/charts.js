/* ============================================================
   SaaSBoard Pro — Chart.js Configurations
   All chart rendering logic with dark-mode–aware theming.
   ============================================================ */

;(function () {
  'use strict';

  // ── Theme Helpers ───────────────────────────────────────────
  function isDark() {
    return document.body.classList.contains('dark');
  }

  function getThemeColors() {
    const dark = isDark();
    return {
      textColor:     dark ? '#9ca3af' : '#6b7280',
      gridColor:     dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
      tooltipBg:     dark ? '#1f2937' : '#ffffff',
      tooltipTitle:  dark ? '#f1f3f7' : '#111827',
      tooltipBody:   dark ? '#9ca3af' : '#6b7280',
      tooltipBorder: dark ? '#374151' : '#e5e7eb',
      // Primary gradient
      primaryStart:  dark ? 'rgba(99,102,241,0.35)' : 'rgba(99,102,241,0.18)',
      primaryEnd:    dark ? 'rgba(99,102,241,0.0)'  : 'rgba(99,102,241,0.0)',
      primaryLine:   '#6366f1',
      // Secondary
      secondaryStart: dark ? 'rgba(16,185,129,0.3)' : 'rgba(16,185,129,0.15)',
      secondaryEnd:   dark ? 'rgba(16,185,129,0.0)' : 'rgba(16,185,129,0.0)',
      secondaryLine:  '#10b981',
      // Accent
      accentLine:  '#f59e0b',
      dangerLine:  '#ef4444',
      infoLine:    '#3b82f6',
    };
  }

  // ── Chart.js Global Defaults ────────────────────────────────
  function setChartDefaults() {
    const c = getThemeColors();
    Chart.defaults.font.family = "'DM Sans', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = c.textColor;
    Chart.defaults.plugins.tooltip.backgroundColor = c.tooltipBg;
    Chart.defaults.plugins.tooltip.titleColor = c.tooltipTitle;
    Chart.defaults.plugins.tooltip.bodyColor = c.tooltipBody;
    Chart.defaults.plugins.tooltip.borderColor = c.tooltipBorder;
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.displayColors = true;
    Chart.defaults.plugins.tooltip.boxPadding = 4;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyle = 'circle';
    Chart.defaults.plugins.legend.labels.padding = 16;
  }

  setChartDefaults();

  // ── Store chart instances for theme updates ─────────────────
  const charts = {};

  // ── Helper: Create gradient fill ────────────────────────────
  function createGradient(ctx, startColor, endColor) {
    const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    gradient.addColorStop(0, startColor);
    gradient.addColorStop(1, endColor);
    return gradient;
  }

  // ── Shared axis options ─────────────────────────────────────
  function getAxisOptions() {
    const c = getThemeColors();
    return {
      x: {
        grid: { display: false },
        ticks: { color: c.textColor, font: { size: 11 } },
        border: { display: false }
      },
      y: {
        grid: { color: c.gridColor, drawBorder: false },
        ticks: { color: c.textColor, font: { size: 11 }, padding: 8 },
        border: { display: false }
      }
    };
  }

  // ── Month Labels ────────────────────────────────────────────
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // ══════════════════════════════════════════════════════════════
  // DASHBOARD PAGE CHARTS
  // ══════════════════════════════════════════════════════════════

  // ── Monthly Revenue Chart (Line/Area) ───────────────────────
  function initRevenueChart() {
    const canvas = document.getElementById('revenueChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = getThemeColors();

    charts.revenue = new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Revenue',
            data: [18200, 22400, 19800, 26300, 24100, 29800, 32100, 35600, 33400, 38900, 41200, 45200],
            borderColor: c.primaryLine,
            backgroundColor: createGradient(ctx, c.primaryStart, c.primaryEnd),
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: c.primaryLine,
            pointHoverBorderColor: isDark() ? '#181a20' : '#ffffff',
            pointHoverBorderWidth: 3,
          },
          {
            label: 'Expenses',
            data: [12100, 14200, 11800, 15300, 13800, 16200, 17500, 19200, 18100, 21400, 22800, 24500],
            borderColor: c.secondaryLine,
            backgroundColor: createGradient(ctx, c.secondaryStart, c.secondaryEnd),
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: c.secondaryLine,
            pointHoverBorderColor: isDark() ? '#181a20' : '#ffffff',
            pointHoverBorderWidth: 3,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: getAxisOptions(),
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              boxWidth: 8,
              boxHeight: 8,
            }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ': $' + ctx.parsed.y.toLocaleString();
              }
            }
          }
        }
      }
    });
  }

  // ── Traffic Sources Chart (Doughnut) ─────────────────────────
  function initTrafficChart() {
    const canvas = document.getElementById('trafficChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    charts.traffic = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Organic Search', 'Direct', 'Social Media', 'Referral', 'Email'],
        datasets: [{
          data: [42, 24, 18, 10, 6],
          backgroundColor: [
            '#6366f1',
            '#10b981',
            '#f59e0b',
            '#3b82f6',
            '#ef4444'
          ],
          borderWidth: 0,
          hoverOffset: 6,
          borderRadius: 4,
          spacing: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 8,
              boxHeight: 8,
              padding: 14,
              font: { size: 12 }
            }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.label + ': ' + ctx.parsed + '%';
              }
            }
          }
        }
      }
    });
  }

  // ══════════════════════════════════════════════════════════════
  // ANALYTICS PAGE CHARTS
  // ══════════════════════════════════════════════════════════════

  // ── User Growth Chart (Bar) ─────────────────────────────────
  function initUserGrowthChart() {
    const canvas = document.getElementById('userGrowthChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = getThemeColors();

    charts.userGrowth = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'New Users',
            data: [420, 580, 520, 690, 640, 750, 810, 920, 870, 1050, 1120, 1240],
            backgroundColor: c.primaryLine,
            borderRadius: 6,
            barPercentage: 0.6,
            categoryPercentage: 0.7,
          },
          {
            label: 'Churned',
            data: [80, 110, 95, 120, 105, 130, 140, 155, 145, 170, 185, 200],
            backgroundColor: isDark() ? 'rgba(239,68,68,0.5)' : 'rgba(239,68,68,0.65)',
            borderRadius: 6,
            barPercentage: 0.6,
            categoryPercentage: 0.7,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: getAxisOptions(),
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: { boxWidth: 8, boxHeight: 8 }
          }
        }
      }
    });
  }

  // ── Sales Statistics Chart (Line) ───────────────────────────
  function initSalesChart() {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = getThemeColors();

    charts.sales = new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Subscriptions',
            data: [120, 145, 132, 168, 155, 190, 205, 228, 215, 252, 270, 320],
            borderColor: c.primaryLine,
            backgroundColor: 'transparent',
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: c.primaryLine,
          },
          {
            label: 'One-time',
            data: [65, 72, 58, 85, 78, 92, 88, 105, 95, 118, 125, 142],
            borderColor: c.accentLine,
            backgroundColor: 'transparent',
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: c.accentLine,
          },
          {
            label: 'Enterprise',
            data: [15, 18, 22, 20, 25, 28, 32, 35, 30, 38, 42, 48],
            borderColor: c.infoLine,
            backgroundColor: 'transparent',
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: c.infoLine,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: getAxisOptions(),
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: { boxWidth: 8, boxHeight: 8 }
          }
        }
      }
    });
  }

  // ── Detailed Revenue Chart (analytics page) ─────────────────
  function initAnalyticsRevenueChart() {
    const canvas = document.getElementById('analyticsRevenueChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const c = getThemeColors();

    charts.analyticsRevenue = new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Monthly Revenue',
          data: [18200, 22400, 19800, 26300, 24100, 29800, 32100, 35600, 33400, 38900, 41200, 45200],
          borderColor: c.primaryLine,
          backgroundColor: createGradient(ctx, c.primaryStart, c.primaryEnd),
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: c.primaryLine,
          pointBorderColor: isDark() ? '#181a20' : '#ffffff',
          pointBorderWidth: 2,
          pointHoverRadius: 7,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          ...getAxisOptions(),
          y: {
            ...getAxisOptions().y,
            ticks: {
              ...getAxisOptions().y.ticks,
              callback: function (val) { return '$' + (val / 1000) + 'k'; }
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return 'Revenue: $' + ctx.parsed.y.toLocaleString();
              }
            }
          }
        }
      }
    });
  }

  // ── Traffic Sources Bar (analytics page) ────────────────────
  function initTrafficSourcesBarChart() {
    const canvas = document.getElementById('trafficSourcesBarChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    charts.trafficBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Organic', 'Direct', 'Social', 'Referral', 'Email', 'Paid'],
        datasets: [{
          label: 'Visitors',
          data: [5230, 2980, 2240, 1250, 750, 1890],
          backgroundColor: [
            '#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#8b5cf6'
          ],
          borderRadius: 8,
          barPercentage: 0.55,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: {
            grid: { color: getThemeColors().gridColor, drawBorder: false },
            ticks: { color: getThemeColors().textColor, font: { size: 11 } },
            border: { display: false }
          },
          y: {
            grid: { display: false },
            ticks: { color: getThemeColors().textColor, font: { size: 12 } },
            border: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  // ══════════════════════════════════════════════════════════════
  // INITIALIZATION
  // ══════════════════════════════════════════════════════════════

  function initAllCharts() {
    // Dashboard
    initRevenueChart();
    initTrafficChart();
    // Analytics
    initUserGrowthChart();
    initSalesChart();
    initAnalyticsRevenueChart();
    initTrafficSourcesBarChart();
  }

  // ── Theme Change Handler ────────────────────────────────────
  // Rebuild charts when dark/light mode changes
  function rebuildAllCharts() {
    setChartDefaults();
    Object.values(charts).forEach(function (chart) {
      if (chart) chart.destroy();
    });
    initAllCharts();
  }

  window.addEventListener('themechange', rebuildAllCharts);

  // ── Init on DOM Ready ───────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllCharts);
  } else {
    initAllCharts();
  }

})();
