import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Coffee, 
  Home, 
  MapPin, 
  Search,
  ArrowLeft,
  Heart
} from "lucide-react";

const helpfulLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Locations", href: "/locations", icon: MapPin },
  { name: "Order Food", href: "/order-food", icon: Coffee },
  { name: "Shop", href: "/shop", icon: Search }
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* 404 Graphic */}
          <div className="mb-8">
            <div className="relative">
              <div className="text-9xl font-bold text-coffee-brown/20">404</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Coffee className="h-24 w-24 text-mustard" />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <Card className="p-8 mb-8 border-0 shadow-lg">
            <CardContent className="space-y-6">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-coffee-brown mb-4">
                Oops! Page Not Found
              </h1>
              
              <p className="text-lg text-slate-gray leading-relaxed mb-6">
                Looks like you've wandered off the beaten path. Don't worry – even the best 
                coffee beans sometimes take an unexpected route!
              </p>
              
              <p className="text-slate-gray mb-8">
                The page you're looking for might have been moved, deleted, or never existed. 
                But don't let that stop you from exploring our amazing coffee and brunch offerings.
              </p>

              {/* Primary CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-mustard text-coffee-brown hover:bg-mustard/90">
                  <Link href="/">
                    <Home className="mr-2 h-5 w-5" />
                    Back to Home
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-coffee-brown text-coffee-brown hover:bg-coffee-brown hover:text-cream">
                  <Link href="/locations">
                    <MapPin className="mr-2 h-5 w-5" />
                    Find a Location
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Helpful Links */}
          <div className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-coffee-brown mb-6">
              Where would you like to go?
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {helpfulLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.name} href={link.href}>
                    <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 border-coffee-brown/20">
                      <CardContent className="space-y-3 p-0">
                        <Icon className="h-8 w-8 text-mustard mx-auto" />
                        <span className="font-medium text-coffee-brown">{link.name}</span>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Fun Message */}
          <Card className="p-6 bg-coffee-brown text-cream border-0">
            <CardContent className="space-y-3 p-0">
              <div className="flex items-center justify-center space-x-2">
                <Heart className="h-5 w-5 text-mustard" />
                <span className="font-serif text-lg">Coffee Fact</span>
                <Heart className="h-5 w-5 text-mustard" />
              </div>
              <p className="text-cream/90">
                Did you know? The average coffee drinker consumes about 3 cups per day. 
                That's 1,095 cups of coffee annually! Time to make your next cup count at Soul Brew.
              </p>
            </CardContent>
          </Card>

          {/* Search Suggestion */}
          <div className="mt-8">
            <p className="text-slate-gray mb-4">
              Still can't find what you're looking for?
            </p>
            <Button variant="outline" className="border-coffee-brown text-coffee-brown hover:bg-coffee-brown hover:text-cream">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back to Previous Page
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}