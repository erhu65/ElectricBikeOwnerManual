"use client";

import { useState } from "react";
import {
  Calendar,
  Shield,
  User,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  XCircle,
  AlertTriangle,
  QrCode,
  Battery,
  Zap,
  Wrench,
  Settings,
} from "lucide-react";
import ItemLifeInfoCard from "@/components/ItemLifeInfoCard";

const WarrantySection = () => {
  // Mock warranty data
  const warrantyData = {
    product: {
      name: "E-Bike X2000",
      model: "EBX-2000-PRO",
      serialNumber: "EBX2000240001",
      purchaseDate: "2024-03-15",
    },
    warranty: {
      startDate: "2024-03-15",
      endDate: "2026-03-15",
      period: "24 months",
      remainingDays: 183,
      totalDays: 730, // 24 months ≈ 730 days
      status: "active", // active, expired, invalid
    },
    owner: {
      name: "John Wang",
      email: "j***@email.com",
      phone: "09****1234",
    },
    coverage: {
      included: ["Battery", "Motor", "Frame", "Controller", "Charger"],
      excluded: ["Normal wear", "Accidents", "Human damage", "Modified parts"],
      itemsLifeInfo: [
        {
          name: "Battery",
          icon: "battery",
          health: "Good",
          healthStatus: "good" as const,
          remainingLife: 82,
          estimatedYears: 1.5,
          details: [
            { label: "Charge Cycles", value: "324 / 800" },
            { label: "Last Charged", value: "2024-09-20" },
            { label: "Temperature", value: "Normal" },
          ],
        },
        {
          name: "Motor",
          icon: "motor",
          health: "Excellent",
          healthStatus: "excellent" as const,
          remainingLife: 95,
          estimatedYears: 3.2,
          details: [
            { label: "Operating Hours", value: "1,245 hrs" },
            { label: "Performance", value: "100%" },
            { label: "Temperature", value: "Normal" },
          ],
        },
        {
          name: "Controller",
          icon: "controller",
          health: "Good",
          healthStatus: "good" as const,
          remainingLife: 88,
          estimatedYears: 2.1,
          details: [
            { label: "Firmware Version", value: "v2.1.3" },
            { label: "Last Update", value: "2024-08-15" },
            { label: "Error Count", value: "0" },
          ],
        },
      ],
    },
    support: {
      phone: "0800-123-456",
      email: "support@ebike.com",
      serviceCenter: "100 Songren Rd, Xinyi District, Taipei",
    },
    lastUpdated: "2024-09-20 14:30:00",
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "active":
        return {
          icon: <CheckCircle className="w-5 h-5" />,
          text: "Active",
          className: "status-badge status-active",
        };
      case "expired":
        return {
          icon: <XCircle className="w-5 h-5" />,
          text: "Expired",
          className: "status-badge status-expired",
        };
      case "invalid":
        return {
          icon: <AlertTriangle className="w-5 h-5" />,
          text: "Invalid Serial",
          className: "status-badge status-invalid",
        };
      default:
        return {
          icon: <AlertTriangle className="w-5 h-5" />,
          text: "Unknown Status",
          className: "status-badge status-invalid",
        };
    }
  };

  const statusInfo = getStatusInfo(warrantyData.warranty.status);

  // Calculate progress percentage for warranty period
  const getProgressPercentage = () => {
    const { remainingDays, totalDays } = warrantyData.warranty;
    const elapsedDays = totalDays - remainingDays;
    return Math.min(Math.max((elapsedDays / totalDays) * 100, 0), 100);
  };

  const progressPercentage = getProgressPercentage();

  return (
    <section id="warranty" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">My Warranty Information</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            View your complete electric bike warranty details, including product
            information, coverage scope, and customer service contact
            information
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Product Information */}
          <div className="warranty-card">
            <div className="flex items-center mb-6">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Product Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Product Name
                  </span>
                  <span className="text-gray-900 font-semibold">
                    {warrantyData.product.name}
                  </span>
                </div>
                <div className="info-item">
                  <span className="font-medium text-gray-700">Model</span>
                  <span className="text-gray-900">
                    {warrantyData.product.model}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Serial Number
                  </span>
                  <span className="text-gray-900 font-mono">
                    {warrantyData.product.serialNumber}
                  </span>
                </div>
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Purchase Date
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.product.purchaseDate}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Warranty Details */}
          <div className="warranty-card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Warranty Details
                </h3>
              </div>
              <div className={statusInfo.className}>
                {statusInfo.icon}
                <span className="ml-2">{statusInfo.text}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Warranty Start
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.warranty.startDate}
                  </span>
                </div>
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Warranty End
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.warranty.endDate}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="info-item">
                  <span className="font-medium text-gray-700">
                    Warranty Period
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.warranty.period}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">
                      Remaining Days
                    </span>
                    <span className="text-primary-600 font-semibold">
                      Expires in {warrantyData.warranty.remainingDays} days
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Warranty Progress</span>
                      <span>{Math.round(progressPercentage)}% Used</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Start Date</span>
                      <span className="text-center">
                        Remaining {warrantyData.warranty.remainingDays} /{" "}
                        {warrantyData.warranty.totalDays} days
                      </span>
                      <span>End Date</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Owner Information */}
          <div className="warranty-card">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Owner Information
              </h3>
            </div>

            <div className="space-y-4">
              <div className="info-item">
                <span className="font-medium text-gray-700">
                  Registered Name
                </span>
                <span className="text-gray-900">{warrantyData.owner.name}</span>
              </div>
              <div className="info-item">
                <span className="font-medium text-gray-700">Contact Email</span>
                <span className="text-gray-900">
                  {warrantyData.owner.email}
                </span>
              </div>
              <div className="info-item">
                <span className="font-medium text-gray-700">Contact Phone</span>
                <span className="text-gray-900">
                  {warrantyData.owner.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Coverage Summary */}
          <div className="warranty-card">
            <div className="flex items-center mb-6">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <Wrench className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Warranty Coverage & Component Status
              </h3>
            </div>

            {/* Detailed Component Life Information */}
            <div className="mb-8">
              <h4 className="font-semibold text-green-700 mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Covered Components Status
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {warrantyData.coverage.itemsLifeInfo.map((item, index) => (
                  <ItemLifeInfoCard key={index} item={item} />
                ))}
              </div>
            </div>

            {/* Basic Coverage Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-200">
              <div>
                <h4 className="font-semibold text-green-700 mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  All Covered Items
                </h4>
                <div className="space-y-3">
                  {warrantyData.coverage.included.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-red-700 mb-4 flex items-center">
                  <XCircle className="w-5 h-5 mr-2" />
                  Excluded Items
                </h4>
                <div className="space-y-3">
                  {warrantyData.coverage.excluded.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Support Information */}
          <div className="warranty-card">
            <div className="flex items-center mb-6">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <Phone className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Customer Support
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="info-item">
                  <span className="font-medium text-gray-700 flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Customer Phone
                  </span>
                  <span className="text-gray-900 font-semibold">
                    {warrantyData.support.phone}
                  </span>
                </div>
                <div className="info-item">
                  <span className="font-medium text-gray-700 flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Customer Email
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.support.email}
                  </span>
                </div>
                <div className="info-item">
                  <span className="font-medium text-gray-700 flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    Service Center
                  </span>
                  <span className="text-gray-900">
                    {warrantyData.support.serviceCenter}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <QrCode className="w-20 h-20 text-gray-600" />
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Scan QR Code
                  <br />
                  Quick Contact Support
                </p>
              </div>
            </div>
          </div>

          {/* Verification Status */}
          <div className="warranty-card bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-gray-200 p-3 rounded-lg mr-4">
                  <Settings className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Verification Status
                  </h4>
                  <p className="text-sm text-gray-600">
                    Last Updated: {warrantyData.lastUpdated}
                  </p>
                </div>
              </div>
              <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200">
                Re-verify
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WarrantySection;
