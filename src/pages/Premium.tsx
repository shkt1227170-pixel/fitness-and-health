import React from 'react';
import { Check, Crown, Star, Zap, Target, Brain, Shield, Headphones } from 'lucide-react';

const Premium: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: 0,
      period: 'forever',
      description: 'Perfect for getting started with your fitness journey',
      features: [
        'Basic workout plans',
        'Exercise library access',
        'Basic nutrition tracking',
        'Progress photos',
        'Community access',
        'Basic habit tracking'
      ],
      limitations: [
        'Limited to 3 workout plans',
        'Basic analytics only',
        'No AI coaching',
        'Standard support'
      ],
      current: false,
      popular: false
    },
    {
      name: 'Premium',
      price: 19.99,
      period: 'month',
      description: 'Comprehensive fitness tools for serious results',
      features: [
        'Unlimited personalized workout plans',
        'AI-powered coaching suggestions',
        'Advanced nutrition analysis',
        'Detailed progress analytics',
        'Custom meal planning',
        'Priority community access',
        'Wearable device integration',
        'Advanced habit tracking',
        'Progress comparison tools',
        'Export data functionality'
      ],
      limitations: [],
      current: false,
      popular: true
    },
    {
      name: 'Elite',
      price: 39.99,
      period: 'month',
      description: 'Ultimate fitness experience with personal coaching',
      features: [
        'Everything in Premium',
        '1-on-1 virtual coaching sessions',
        'Personalized recovery plans',
        'Advanced body composition analysis',
        'Injury prevention programs',
        'Nutrition consultations',
        'Custom supplement recommendations',
        'Elite community access',
        'Priority customer support',
        'Beta feature access'
      ],
      limitations: [],
      current: false,
      popular: false
    }
  ];

  const premiumFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Coaching',
      description: 'Get intelligent recommendations based on your progress, preferences, and goals. Our AI learns from your patterns to provide personalized guidance.',
      color: 'text-blue-600'
    },
    {
      icon: Target,
      title: 'Advanced Analytics',
      description: 'Deep insights into your fitness journey with detailed charts, trends, and predictive analytics to help you reach your goals faster.',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'Unlimited Everything',
      description: 'Access to all workout plans, unlimited meal plans, advanced tracking features, and priority access to new features.',
      color: 'text-orange-600'
    },
    {
      icon: Shield,
      title: 'Data Security & Privacy',
      description: 'Your health data is protected with enterprise-grade security. Export your data anytime and maintain full control.',
      color: 'text-purple-600'
    }
  ];

  const testimonials = [
    {
      name: 'Jessica Chen',
      role: 'Premium Member',
      image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'The AI coaching feature is incredible. It\'s like having a personal trainer who knows exactly what I need.',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Elite Member',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'The 1-on-1 coaching sessions have transformed my training. Worth every penny for the personalized attention.',
      rating: 5
    },
    {
      name: 'Sarah Kim',
      role: 'Premium Member',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'The advanced analytics helped me identify patterns I never noticed. My progress has accelerated dramatically.',
      rating: 5
    }
  ];

  const faq = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your premium features will remain active until the end of your current billing period.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial for Premium plans. You can explore all premium features risk-free before committing.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All payments are processed securely.'
    },
    {
      question: 'Can I switch between plans?',
      answer: 'Absolutely! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
    },
    {
      question: 'Do you offer student or family discounts?',
      answer: 'Yes! We offer 50% student discounts with valid ID and family plans for up to 6 members at a 40% discount.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Crown className="h-8 w-8 text-orange-500 mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">Premium Plans</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Unlock your full potential with advanced features, personalized coaching, and comprehensive analytics
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-sm border-2 transition-all duration-300 hover:shadow-lg ${
                plan.popular 
                  ? 'border-orange-500 transform scale-105' 
                  : 'border-gray-200 hover:border-orange-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Includes:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Limitations:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-center">
                            <div className="h-5 w-5 border border-gray-300 rounded mr-3 flex-shrink-0"></div>
                            <span className="text-gray-500">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.name === 'Free'
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600'
                      : 'bg-orange-500 text-white hover:bg-orange-600'
                  }`}
                >
                  {plan.current ? 'Current Plan' : plan.name === 'Free' ? 'Continue Free' : 'Start Free Trial'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Features */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Go Premium?</h2>
            <p className="text-xl text-gray-600">Advanced features designed to accelerate your fitness journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {premiumFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className={`inline-flex p-3 rounded-lg mb-4 ${feature.color} bg-opacity-10`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Premium Members Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied premium members</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Got questions? We have answers.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faq.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.question}</h3>
                <p className="text-gray-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-center text-white">
          <Crown className="h-12 w-12 mx-auto mb-4 text-orange-100" />
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Fitness Journey?</h2>
          <p className="text-xl mb-6 text-orange-100">
            Start your 14-day free trial today. No commitment, cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors flex items-center justify-center">
              <Headphones className="h-5 w-5 mr-2" />
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;