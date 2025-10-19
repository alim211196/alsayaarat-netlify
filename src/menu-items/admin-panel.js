// assets
import {
  Book1,
  I24Support,
  Profile2User,
  KyberNetwork,
  UserEdit,
  ShieldSecurity,
  Category2,
  Car,
  WalletMoney,
  MessageQuestion,
  Setting2,
  DocumentText,
  People,
  Chart,
  Global,
  Box,
  ElementPlus,
  Profile,
  LanguageSquare,
  CloudAdd
} from 'iconsax-reactjs';

// icons
const icons = {
  dashboard: Book1,
  applications: KyberNetwork,
  user: UserEdit,
  shield: ShieldSecurity,
  category: Category2,
  car: Car,
  wallet: WalletMoney,
  faq: MessageQuestion,
  setting: Setting2,
  document: DocumentText,
  team: People,
  chart: Chart,
  global: Global,
  box: Box,
  element: ElementPlus,
  profile: Profile,
  language: LanguageSquare,
  upload: CloudAdd
};

// ==============================|| MENU ITEMS - ADMIN PANEL ||============================== //

const adminPanel = {
  id: 'group-admin-panel',
  title: 'managements',
  icon: icons.applications,
  type: 'group',
  breadcrumbs: true,
  children: [
    {
      id: 'staff-management',
      title: 'Staff Management',
      type: 'collapse',
      icon: icons.user,
      children: [
        {
          id: 'staff',
          title: 'Staff',
          type: 'item',
          breadcrumbs: true,
          url: '/staff-management/staff'
        },
        {
          id: 'roles',
          title: 'Roles',
          type: 'item',
          breadcrumbs: true,
          url: '/staff-management/roles'
        },
        {
          id: 'permissions',
          title: 'Permissions',
          type: 'item',
          breadcrumbs: true,
          url: '/staff-management/permissions'
        },
        {
          id: 'department',
          title: 'Departments',
          type: 'item',
          breadcrumbs: true,
          url: '/staff-management/department'
        }
      ]
    },
    {
      id: 'parallax-slider',
      title: 'Parallax Slider',
      type: 'item',
      breadcrumbs: true,
      icon: icons.dashboard,
      url: '/parallax-slider'
    },
    {
      id: 'content',
      title: 'Content',
      type: 'collapse',
      icon: icons.document,
      children: [
        {
          id: 'all-cars',
          title: 'All Cars',
          type: 'item',
          breadcrumbs: true,
          url: '/content/all-cars'
        },
        {
          id: 'all-drafted-cars',
          title: 'All Drafted Cars',
          type: 'item',
          breadcrumbs: true,
          url: '/content/all-drafted-cars'
        },
        {
          id: 'reported-cars',
          title: 'Reported Cars',
          type: 'item',
          breadcrumbs: false,
          url: '/content/reported-cars'
        },
        {
          id: 'locations',
          title: 'Locations',
          type: 'item',
          breadcrumbs: false,
          url: '/content/locations'
        },
        {
          id: 'paypal-settings',
          title: 'Paypal Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/content/paypal-settings'
        },
        {
          id: 'payment-history',
          title: 'Payment History',
          type: 'item',
          breadcrumbs: false,
          url: '/content/payment-history'
        },
        {
          id: 'site-settings',
          title: 'Site Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/content/site-settings'
        },
        {
          id: 'map-settings',
          title: 'Map Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/content/map-settings'
        },
        {
          id: 'send-newsletter',
          title: 'Send Newsletter',
          type: 'item',
          breadcrumbs: false,
          url: '/content/send-newsletter'
        },
        {
          id: 'email-tracker',
          title: 'Email Tracker',
          type: 'item',
          breadcrumbs: false,
          url: '/content/email-tracker'
        },
        {
          id: 'bulk-email',
          title: 'Bulk Email',
          type: 'item',
          breadcrumbs: false,
          url: '/content/bulk-email'
        },
        {
          id: 'home-banners',
          title: 'Home Banners',
          type: 'item',
          breadcrumbs: false,
          url: '/content/home-banners'
        },
        {
          id: 'all-testimonial',
          title: 'All Testimonial',
          type: 'item',
          breadcrumbs: true,
          url: '/content/all-testimonial'
        },
        {
          id: 'all-team',
          title: 'All Team',
          type: 'item',
          breadcrumbs: true,
          url: '/content/all-team'
        }
      ]
    },
    {
      id: 'car-config-options',
      title: 'Car Config Options',
      type: 'collapse',
      icon: icons.car,
      children: [
        {
          id: 'all-car-categories',
          title: 'All Car Categories',
          type: 'item',
          breadcrumbs: true,
          url: '/car-config-options/all-car-categories'
        },
        {
          id: 'brand-models',
          title: 'Brand Models',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/brand-models'
        },
        {
          id: 'body-condition',
          title: 'Body Condition',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/body-condition'
        },
        {
          id: 'transmission-types',
          title: 'Transmission Types',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/transmission-types'
        },
        {
          id: 'fuel-types',
          title: 'Fuel Types',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/fuel-types'
        },
        {
          id: 'mechanical condition',
          title: 'Mechanical Condition',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/mechanical condition'
        },
        {
          id: 'trim',
          title: 'Trim',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/trim'
        },
        {
          id: 'regional-specs',
          title: 'Regional Specs',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/regional-specs'
        },
        {
          id: 'exterior-features',
          title: 'Exterior Features',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/exterior-features'
        },
        {
          id: 'interior-features',
          title: 'Interior Features',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/interior-features'
        },
        {
          id: 'security',
          title: 'Security',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/security'
        },
        {
          id: 'custom-fields',
          title: 'Custom Fields',
          type: 'item',
          breadcrumbs: false,
          url: '/car-config-options/custom-fields'
        }
      ]
    },
    {
      id: 'profile',
      title: 'Profile',
      type: 'item',
      breadcrumbs: false,
      icon: icons.profile,
      url: '/profile'
    },

    {
      id: 'packages',
      title: 'Packages',
      type: 'collapse',
      icon: icons.box,
      children: [
        {
          id: 'all-individual-packages',
          title: 'All Individual Packages',
          type: 'item',
          breadcrumbs: true,
          url: '/packages/all-individual-packages'
        },
        {
          id: 'all-dealer-packages',
          title: 'All Dealer Packages',
          type: 'item',
          breadcrumbs: true,
          url: '/packages/all-dealer-packages'
        },
        {
          id: 'package-settings',
          title: 'Package Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/packages/package-settings'
        }
      ]
    },
    {
      id: 'users',
      title: 'Users',
      type: 'item',
      breadcrumbs: true,
      icon: icons.team,
      url: '/users'
    },

    {
      id: 'widgets',
      title: 'Widgets',
      type: 'collapse',
      icon: icons.element,
      children: [
        {
          id: 'all-widgets',
          title: 'All Widgets',
          type: 'item',
          breadcrumbs: true,
          url: '/widgets/all-widgets'
        },
        {
          id: 'widget-positions',
          title: 'Widget Positions',
          type: 'item',
          breadcrumbs: false,
          url: '/widgets/widget-positions'
        }
      ]
    },
    {
      id: 'blog-news-article',
      title: 'Blog/News/Article',
      type: 'item',
      breadcrumbs: true,
      icon: icons.dashboard,
      url: '/blog-news-article'
    },
    {
      id: 'pages-menus',
      title: 'Pages Menus',
      type: 'collapse',
      icon: icons.setting,
      children: [
        {
          id: 'all-pages',
          title: 'All Pages',
          type: 'item',
          breadcrumbs: true,
          url: '/pages-menus/all-pages'
        },
        {
          id: 'menu',
          title: 'Menu',
          type: 'item',
          breadcrumbs: false,
          url: '/pages-menus/menu'
        },
        {
          id: 'header',
          title: 'Header',
          type: 'item',
          breadcrumbs: false,
          url: '/pages-menus/header'
        },
        {
          id: 'footer',
          title: 'Footer',
          type: 'item',
          breadcrumbs: false,
          url: '/pages-menus/footer'
        }
      ]
    },
    {
      id: 'system',
      title: 'System',
      type: 'collapse',
      icon: icons.setting,
      children: [
        {
          id: 'smtp-email-settings',
          title: 'SMTP Email Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/system/smtp-email-settings'
        },
        {
          id: 'edit-email-text',
          title: 'Edit Email Text',
          type: 'item',
          breadcrumbs: false,
          url: '/system/edit-email-text'
        },
        {
          id: 'debug-email',
          title: 'Debug Email',
          type: 'item',
          breadcrumbs: false,
          url: '/system/debug-email'
        },
        {
          id: 'default-site-settings',
          title: 'Default Site Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/system/default-site-settings'
        },
        {
          id: 'web-admin-settings',
          title: 'Web Admin Settings',
          type: 'item',
          breadcrumbs: false,
          url: '/system/web-admin-settings'
        },
        {
          id: 'clear-unused-images',
          title: 'Clear Unused Images',
          type: 'item',
          breadcrumbs: false,
          url: '/system/clear-unused-images'
        }
      ]
    },
    {
      id: 'ticket-management',
      title: 'Ticket Management',
      type: 'item',
      breadcrumbs: true,
      icon: icons.wallet,
      url: '/ticket-management'
    },
    {
      id: 'faqs-management',
      title: 'FAQs Management',
      type: 'item',
      breadcrumbs: true,
      icon: icons.faq,
      url: '/faqs-management'
    },
    {
      id: 'languages',
      title: 'Languages',
      type: 'item',
      breadcrumbs: true,
      icon: icons.language,
      url: '/languages'
    },
    {
      id: 'auth-settings',
      title: 'Auth Settings',
      type: 'collapse',
      icon: icons.shield,
      children: [
        {
          id: 'admin-auth',
          title: 'Admin Auth',
          type: 'item',
          breadcrumbs: false,
          url: '/auth-settings/admin-auth'
        },
        {
          id: 'dealer-auth',
          title: 'Dealer Auth',
          type: 'item',
          breadcrumbs: false,
          url: '/auth-settings/dealer-auth'
        },
        {
          id: 'user-auth',
          title: 'User Auth',
          type: 'item',
          breadcrumbs: false,
          url: '/auth-settings/user-auth'
        }
      ]
    },
    {
      id: 'contact-inquiries',
      title: 'Contact Inquiries',
      type: 'item',
      breadcrumbs: true,
      icon: icons.global,
      url: '/contact-inquiries'
    },
    {
      id: 'upload-files',
      title: 'Upload Files',
      type: 'item',
      breadcrumbs: true,
      icon: icons.upload,
      url: '/upload-files'
    }
  ]
};

export default adminPanel;
