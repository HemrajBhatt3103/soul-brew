# Soul Brew Coffee Website

A modern, responsive website for Soul Brew Coffee built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

- **Modern Design**: Urban, artsy aesthetic with Soul Brew Coffee branding
- **Responsive Layout**: Mobile-first design that works on all devices
- **Complete Pages**: Home, Locations, Order Food, Coffee & Brunch, Shop, About Us, Contact Us
- **E-commerce Integration**: Product grid with filtering and shopping cart functionality
- **Interactive Elements**: Forms, maps, tabs, and smooth animations
- **SEO Optimized**: Meta tags, structured data, sitemap, and robots.txt
- **Accessibility**: WCAG AA compliant with proper ARIA labels
- **Performance**: Optimized images and efficient loading

## 🎨 Brand Design

### Color Palette
- **Coffee Brown**: #4A2C2A
- **Cream**: #FAF5F0
- **Mustard**: #E1B24B
- **Slate Gray**: #333

### Typography
- **Headings**: Lora (serif)
- **Body**: Inter (sans-serif)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About Us page
│   ├── contact/           # Contact Us page
│   ├── coffee-brunch/     # Coffee & Brunch page
│   ├── locations/         # Locations page
│   ├── order-food/        # Order Food page
│   ├── shop/              # Shop page
│   ├── layout.tsx         # Root layout with navigation and footer
│   ├── page.tsx           # Home page
│   ├── sitemap.ts         # XML sitemap
│   ├── robots.ts          # Robots.txt configuration
│   └── not-found.tsx      # Custom 404 page
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── Navigation.tsx     # Header navigation
│   ├── Footer.tsx        # Footer component
│   └── StructuredData.tsx # SEO structured data
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and configurations
└── app/                  # Global styles and configurations
```

## 🛠️ Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Content Management

### Editing Products

Products are defined in the Shop page (`src/app/shop/page.tsx`). To edit products:

1. **Add New Product**:
   ```typescript
   {
     id: 10,
     name: "Product Name",
     description: "Product description",
     price: 19.99,
     image: "/api/placeholder/300/300",
     category: "coffee-beans",
     rating: 4.5,
     reviews: 100,
     inStock: true
   }
   ```

2. **Product Categories**:
   - `coffee-beans`: Coffee beans and blends
   - `merch`: Mugs, tumblers, brewing equipment
   - `gift-cards`: Digital gift cards

3. **Product Images**:
   - Replace `/api/placeholder/300/300` with actual image paths
   - Recommended size: 300x300px for product images

### Editing Locations

Locations are managed in the Locations page (`src/app/locations/page.tsx`). To edit locations:

1. **Add New Location**:
   ```typescript
   {
     id: 5,
     name: "Location Name",
     address: "Full address",
     phone: "(555) phone-number",
     hours: {
       weekday: "9:00 AM - 6:00 PM",
       weekend: "10:00 AM - 5:00 PM"
     },
     features: ["WiFi", "Outdoor Seating"],
     coordinates: { lat: 40.7128, lng: -74.0060 },
     rating: 4.7
   }
   ```

2. **Location Features**:
   - Available features: Drive-thru, WiFi, Outdoor Seating, Art Gallery, Live Music, Pet Friendly, River View, Bike Parking, Meeting Room, Study Space, Late Night, Student Discount

3. **Map Integration**:
   - The map placeholder can be replaced with Google Maps, Mapbox, or other mapping services
   - Update the `coordinates` object with accurate lat/lng values

### Editing Menu Items

Menu items are defined in the Order Food page (`src/app/order-food/page.tsx`). To edit menu:

1. **Menu Categories**:
   - `coffee`: Hot and cold coffee drinks
   - `brunch`: Breakfast and lunch items
   - `pastries`: Baked goods and desserts
   - `seasonal`: Limited-time offerings

2. **Add Menu Item**:
   ```typescript
   {
     id: 19,
     name: "Menu Item Name",
     description: "Item description",
     price: 12.99,
     image: "/api/placeholder/200/200",
     category: "brunch",
     vegetarian: true,
     glutenFree: false
   }
   ```

### Orders Integration

The website includes placeholders for order integration. To implement real ordering:

1. **Delivery Services**:
   - Update delivery partner logos and links in the Order Food page
   - Integrate with DoorDash, Uber Eats, or other delivery APIs

2. **Shopping Cart**:
   - The cart state is managed in the Shop page component
   - Extend with backend integration for persistent cart storage

3. **Checkout Process**:
   - Add checkout form components
   - Integrate with payment processors (Stripe, PayPal, etc.)
   - Implement order confirmation emails

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
# API Keys
NEXT_PUBLIC_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id

# Database
DATABASE_URL=your_database_url

# Email Service
EMAIL_SERVICE_API_KEY=your_email_key
FROM_EMAIL=hello@soulbrewcoffee.com
```

### Database Integration

The project is set up with Prisma ORM. To use the database:

1. **Update Schema**:
   Edit `prisma/schema.prisma` to define your data models

2. **Run Migrations**:
   ```bash
   npm run db:push
   ```

3. **Use Database Client**:
   ```typescript
   import { db } from '@/lib/db'
   
   // Example: Fetch products
   const products = await db.product.findMany()
   ```

## 📱 Mobile Responsiveness

The website is built mobile-first with responsive breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance (WCAG AA)

## 🚀 Performance

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Efficient bundle size
- Fast page load times
- SEO-friendly structure

## 📊 Analytics

Google Analytics integration placeholder is included. To enable:

1. Add your GA4 ID to environment variables
2. Update the analytics hook in the layout

## 🔍 SEO Features

- **Meta Tags**: Dynamic Open Graph and Twitter Cards
- **Structured Data**: JSON-LD for LocalBusiness and Products
- **Sitemap**: Automatic XML sitemap generation
- **Robots.txt**: Search engine crawling instructions
- **Canonical URLs**: Prevent duplicate content issues

## 🛡️ Security

- Form validation and spam protection
- XSS prevention with proper sanitization
- CSRF protection for forms
- Secure environment variable handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

© 2024 Soul Brew - All Rights Reserved | Powered by New Paltz Marketing

## 🆘 Support

For technical support or content updates:
- Email: hello@soulbrewcoffee.com
- Phone: (555) 123-4567

---

Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and shadcn/ui