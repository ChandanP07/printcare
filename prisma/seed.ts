// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  try {
    // Create default admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)
    
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@printcare.com' },
      update: {},
      create: {
        email: 'admin@printcare.com',
        username: 'admin',
        password: hashedPassword,
        role: 'ADMIN',
      },
    })
    console.log('✅ Admin user created:', adminUser.username)

    // Create default printer models
    const printerModels = [
      { modelName: 'HP LaserJet Pro M404n', brand: 'HP', type: 'LASER' as const },
      { modelName: 'Canon PIXMA G2010', brand: 'Canon', type: 'INKJET' as const },
      { modelName: 'Epson L3150', brand: 'Epson', type: 'INKJET' as const },
      { modelName: 'Brother HL-L2321D', brand: 'Brother', type: 'LASER' as const },
    ]

    for (const model of printerModels) {
      await prisma.printerModel.upsert({
        where: { modelName: model.modelName },
        update: {},
        create: model,
      })
    }
    console.log('✅ Printer models created:', printerModels.length)

    // Get created printer models for cartridge relations
    const hpModel = await prisma.printerModel.findUnique({
      where: { modelName: 'HP LaserJet Pro M404n' }
    })
    const canonModel = await prisma.printerModel.findUnique({
      where: { modelName: 'Canon PIXMA G2010' }
    })

    if (hpModel && canonModel) {
      // Create cartridge models
      const cartridgeModels = [
        {
          modelName: 'HP 58A (CF258A)',
          printerModelId: hpModel.id,
          type: 'ORIGINAL' as const,
          color: 'BLACK' as const,
          pageYield: 3000,
        },
        {
          modelName: 'Canon GI-790 Black',
          printerModelId: canonModel.id,
          type: 'ORIGINAL' as const,
          color: 'BLACK' as const,
          pageYield: 7000,
        }
      ]

      for (const cartridge of cartridgeModels) {
        await prisma.cartridgeModel.upsert({
          where: { modelName: cartridge.modelName },
          update: {},
          create: cartridge,
        })
      }
      console.log('✅ Cartridge models created:', cartridgeModels.length)
    }

    // Create default settings
    const settings = [
      { key: 'COMPANY_NAME', value: 'PrintCare Solutions', description: 'Company Name' },
      { key: 'GST_NUMBER', value: '27XXXXX1234X1Z5', description: 'GST Registration Number' },
      { key: 'DEFAULT_TAX_RATE', value: '18', description: 'Default Tax Rate (%)' },
      { key: 'CURRENCY', value: 'INR', description: 'Currency' },
    ]

    for (const setting of settings) {
      await prisma.setting.upsert({
        where: { key: setting.key },
        update: {},
        create: setting,
      })
    }
    console.log('✅ Settings created:', settings.length)

    // Create cities
    const cities = [
      { name: 'Mumbai', state: 'Maharashtra' },
      { name: 'Delhi', state: 'Delhi' },
      { name: 'Bangalore', state: 'Karnataka' },
      { name: 'Hyderabad', state: 'Telangana' },
      { name: 'Ahmedabad', state: 'Gujarat' },
      { name: 'Chennai', state: 'Tamil Nadu' },
      { name: 'Kolkata', state: 'West Bengal' },
      { name: 'Pune', state: 'Maharashtra' },
      { name: 'Jaipur', state: 'Rajasthan' },
      { name: 'Surat', state: 'Gujarat' },
      { name: 'Lucknow', state: 'Uttar Pradesh' },
      { name: 'Kanpur', state: 'Uttar Pradesh' },
      { name: 'Nagpur', state: 'Maharashtra' },
      { name: 'Indore', state: 'Madhya Pradesh' },
      { name: 'Thane', state: 'Maharashtra' },
      { name: 'Bhopal', state: 'Madhya Pradesh' },
      { name: 'Visakhapatnam', state: 'Andhra Pradesh' },
      { name: 'Pimpri-Chinchwad', state: 'Maharashtra' },
      { name: 'Patna', state: 'Bihar' },
      { name: 'Vadodara', state: 'Gujarat' },
      { name: 'Ghaziabad', state: 'Uttar Pradesh' },
      { name: 'Ludhiana', state: 'Punjab' },
      { name: 'Agra', state: 'Uttar Pradesh' },
      { name: 'Nashik', state: 'Maharashtra' },
      { name: 'Faridabad', state: 'Haryana' },
      { name: 'Meerut', state: 'Uttar Pradesh' },
      { name: 'Rajkot', state: 'Gujarat' },
      { name: 'Kalyan-Dombivali', state: 'Maharashtra' },
      { name: 'Vasai-Virar', state: 'Maharashtra' },
      { name: 'Varanasi', state: 'Uttar Pradesh' },
      { name: 'Srinagar', state: 'Jammu and Kashmir' },
      { name: 'Aurangabad', state: 'Maharashtra' },
      { name: 'Dhanbad', state: 'Jharkhand' },
      { name: 'Amritsar', state: 'Punjab' },
      { name: 'Navi Mumbai', state: 'Maharashtra' },
      { name: 'Allahabad', state: 'Uttar Pradesh' },
      { name: 'Ranchi', state: 'Jharkhand' },
      { name: 'Howrah', state: 'West Bengal' },
      { name: 'Coimbatore', state: 'Tamil Nadu' },
      { name: 'Jabalpur', state: 'Madhya Pradesh' },
      { name: 'Gwalior', state: 'Madhya Pradesh' },
      { name: 'Vijayawada', state: 'Andhra Pradesh' },
      { name: 'Jodhpur', state: 'Rajasthan' },
      { name: 'Madurai', state: 'Tamil Nadu' },
      { name: 'Raipur', state: 'Chhattisgarh' },
      { name: 'Kota', state: 'Rajasthan' },
      { name: 'Chandigarh', state: 'Chandigarh' },
      { name: 'Guwahati', state: 'Assam' },
      { name: 'Solapur', state: 'Maharashtra' },
      { name: 'Hubli-Dharwad', state: 'Karnataka' },
      { name: 'Bhavnagar', state: 'Gujarat' }
    ]

    console.log('Creating cities...')
    for (const cityData of cities) {
      await prisma.city.upsert({
        where: { name: cityData.name },
        update: {},
        create: {
          name: cityData.name,
          state: cityData.state,
          country: 'India'
        }
      })
    }
    console.log('✅ Cities created:', cities.length)

    // Create additional printer models
    const additionalPrinterModels = [
      { modelName: 'HP LaserJet Pro M15w', brand: 'HP', type: 'LASER' as const },
      { modelName: 'Canon PIXMA G3020', brand: 'Canon', type: 'INKJET' as const },
      { modelName: 'Epson EcoTank L3250', brand: 'Epson', type: 'INKJET' as const },
      { modelName: 'Epson EcoTank L5190', brand: 'Epson', type: 'INKJET' as const },
      { modelName: 'Brother DCP-L2541DW', brand: 'Brother', type: 'LASER' as const },
      { modelName: 'Samsung Xpress M2020', brand: 'Samsung', type: 'LASER' as const },
      { modelName: 'Xerox WorkCentre 3025', brand: 'Xerox', type: 'LASER' as const }
    ]

    for (const model of additionalPrinterModels) {
      await prisma.printerModel.upsert({
        where: { modelName: model.modelName },
        update: {},
        create: model,
      })
    }
    console.log('✅ Additional printer models created:', additionalPrinterModels.length)

    // Create additional settings
    const additionalSettings = [
      { key: 'auto_backup_enabled', value: 'true', description: 'Enable automatic database backups' },
      { key: 'notification_email', value: 'notifications@printcare.com', description: 'Email for system notifications' }
    ]

    for (const setting of additionalSettings) {
      await prisma.setting.upsert({
        where: { key: setting.key },
        update: {},
        create: setting,
      })
    }
    console.log('✅ Additional settings created:', additionalSettings.length)

    console.log('🎉 Database seeded successfully!')
    console.log('📋 Summary:')
    console.log('   - Admin user: admin@printcare.com / admin123')
    console.log('   - Cities:', cities.length)
    console.log('   - Printer models:', printerModels.length + additionalPrinterModels.length)
    console.log('   - Cartridge models: 2')
    console.log('   - Settings:', settings.length + additionalSettings.length)
    
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })