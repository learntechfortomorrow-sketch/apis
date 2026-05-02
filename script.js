// Conversion factors and formulas
const conversionRates = {
    // Length (base: meter)
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001,
        micrometer: 0.000001,
        nanometer: 0.000000001,
        mile: 1609.344,
        yard: 0.9144,
        foot: 0.3048,
        inch: 0.0254,
        'nautical-mile': 1852
    },

    // Weight/Mass (base: kilogram)
    weight: {
        kilogram: 1,
        gram: 0.001,
        milligram: 0.000001,
        'metric-ton': 1000,
        pound: 0.45359237,
        ounce: 0.028349523125,
        stone: 6.35029318,
        'ton-us': 907.18474,
        'ton-uk': 1016.0469088
    },

    // Area (base: square meter)
    area: {
        'square-meter': 1,
        'square-kilometer': 1000000,
        'square-centimeter': 0.0001,
        'square-millimeter': 0.000001,
        hectare: 10000,
        acre: 4046.8564224,
        'square-mile': 2589988.110336,
        'square-yard': 0.83612736,
        'square-foot': 0.09290304,
        'square-inch': 0.00064516
    },

    // Volume (base: cubic meter)
    volume: {
        'cubic-meter': 1,
        'cubic-kilometer': 1000000000,
        'cubic-centimeter': 0.000001,
        'cubic-millimeter': 0.000000001,
        liter: 0.001,
        milliliter: 0.000001,
        'gallon-us': 0.003785411784,
        'gallon-uk': 0.00454609,
        'quart-us': 0.000946352946,
        'pint-us': 0.000473176473,
        cup: 0.000236588236,
        'fluid-ounce-us': 0.0000295735295625,
        tablespoon: 0.00001478676478125,
        teaspoon: 0.00000492892159375,
        'cubic-foot': 0.028316846592,
        'cubic-inch': 0.000016387064
    },

    // Speed (base: meter/second)
    speed: {
        'meter-second': 1,
        'kilometer-hour': 0.277777777778,
        'mile-hour': 0.44704,
        knot: 0.514444444444,
        'foot-second': 0.3048,
        mach: 343,
        'speed-of-light': 299792458
    },

    // Time (base: second)
    time: {
        second: 1,
        millisecond: 0.001,
        microsecond: 0.000001,
        nanosecond: 0.000000001,
        minute: 60,
        hour: 3600,
        day: 86400,
        week: 604800,
        month: 2629746,
        year: 31556952
    },

    // Digital Storage (base: byte)
    digital: {
        bit: 0.125,
        byte: 1,
        kilobyte: 1000,
        megabyte: 1000000,
        gigabyte: 1000000000,
        terabyte: 1000000000000,
        petabyte: 1000000000000000,
        kibibyte: 1024,
        mebibyte: 1048576,
        gibibyte: 1073741824,
        tebibyte: 1099511627776
    },

    // Force (base: newton)
    force: {
        newton: 1,
        kilonewton: 1000,
        dyne: 0.00001,
        'pound-force': 4.4482216152605,
        poundal: 0.138254954376,
        'kilogram-force': 9.80665
    },

    // Pressure (base: pascal)
    pressure: {
        pascal: 1,
        kilopascal: 1000,
        bar: 100000,
        psi: 6894.757293168,
        atmosphere: 101325,
        torr: 133.322368421,
        mmhg: 133.322387415
    },

    // Energy (base: joule)
    energy: {
        joule: 1,
        kilojoule: 1000,
        calorie: 4.184,
        kilocalorie: 4184,
        'watt-hour': 3600,
        'kilowatt-hour': 3600000,
        electronvolt: 1.602176634e-19,
        btu: 1055.05585262,
        'foot-pound': 1.3558179483314
    },

    // Power (base: watt)
    power: {
        watt: 1,
        kilowatt: 1000,
        megawatt: 1000000,
        horsepower: 745.699871582,
        'horsepower-metric': 735.49875,
        'btu-hour': 0.29307107,
        'calorie-second': 4.184
    },

    // Fuel Efficiency (base: km/l)
    'fuel-efficiency': {
        'mpg-us': 0.425143707,
        'mpg-uk': 0.354006044,
        'km-liter': 1,
        'liter-100km': 'special'
    },

    // Flow Rate (base: cubic meter/second)
    'flow-rate': {
        'cubic-meter-second': 1,
        'cubic-meter-hour': 0.000277777778,
        'liter-second': 0.001,
        'liter-minute': 0.000016666667,
        'gallon-minute-us': 0.000063090196,
        'gallon-hour-us': 0.000001051503,
        'cubic-foot-second': 0.028316846592,
        'cubic-foot-minute': 0.000471947443
    },

    // Luminance (base: candela/m²)
    luminance: {
        'candela-square-meter': 1,
        nit: 1,
        stilb: 10000,
        lambert: 3183.09886184,
        'foot-lambert': 3.426259099
    },

    // Illumination (base: lux)
    illumination: {
        lux: 1,
        phot: 10000,
        'foot-candle': 10.763910417
    },

    // Voltage (base: volt)
    voltage: {
        volt: 1,
        millivolt: 0.001,
        kilovolt: 1000,
        microvolt: 0.000001
    },

    // Current (base: ampere)
    current: {
        ampere: 1,
        milliampere: 0.001,
        microampere: 0.000001,
        kiloampere: 1000
    },

    // Resistance (base: ohm)
    resistance: {
        ohm: 1,
        kiloohm: 1000,
        megaohm: 1000000,
        milliohm: 0.001
    },

    // Capacitance (base: farad)
    capacitance: {
        farad: 1,
        millifarad: 0.001,
        microfarad: 0.000001,
        nanofarad: 0.000000001,
        picofarad: 0.000000000001
    },

    // Inductance (base: henry)
    inductance: {
        henry: 1,
        millihenry: 0.001,
        microhenry: 0.000001,
        nanohenry: 0.000000001
    },

    // Frequency (base: hertz)
    frequency: {
        hertz: 1,
        kilohertz: 1000,
        megahertz: 1000000,
        gigahertz: 1000000000,
        rpm: 0.016666666667
    },

    // Magnetic Flux (base: weber)
    'magnetic-flux': {
        weber: 1,
        milliweber: 0.001,
        microweber: 0.000001,
        maxwell: 1e-8
    },

    // Magnetic Field (base: tesla)
    'magnetic-field': {
        tesla: 1,
        millitesla: 0.001,
        gauss: 0.0001,
        gamma: 1e-9
    },

    // Density (base: kg/m³)
    density: {
        'kg-cubic-meter': 1,
        'g-cubic-centimeter': 1000,
        'g-cubic-millimeter': 1000000,
        'lb-cubic-foot': 16.01846337,
        'lb-cubic-inch': 27679.90471,
        'lb-gallon-us': 119.826427,
        'lb-gallon-uk': 99.7763727
    },

    // Dynamic Viscosity (base: Pa·s)
    'viscosity-dynamic': {
        'pascal-second': 1,
        poise: 0.1,
        centipoise: 0.001,
        reyn: 6894.757293168
    },

    // Kinematic Viscosity (base: m²/s)
    'viscosity-kinematic': {
        'square-meter-second': 1,
        'square-centimeter-second': 0.0001,
        stokes: 0.0001,
        'square-foot-second': 0.09290304
    },

    // Radiation Absorbed Dose (base: gray)
    'radiation-absorbed': {
        gray: 1,
        milligray: 0.001,
        rad: 0.01
    },

    // Radiation Exposure (base: C/kg)
    'radiation-exposure': {
        'coulomb-kg': 1,
        roentgen: 0.000258
    },

    // Angle (base: degree)
    angle: {
        degree: 1,
        radian: 57.2957795131,
        gradian: 0.9,
        minute: 0.016666666667,
        second: 0.000277777778,
        turn: 360
    },

    // Data Transfer (base: bit/second)
    'data-transfer': {
        'bit-second': 1,
        'kilobit-second': 1000,
        'megabit-second': 1000000,
        'gigabit-second': 1000000000,
        'byte-second': 8,
        'kilobyte-second': 8000,
        'megabyte-second': 8000000
    },

    // Typography (base: point)
    typography: {
        point: 1,
        pica: 12,
        inch: 72,
        millimeter: 2.83464566929,
        pixel: 0.75
    }
};

// Temperature conversion functions
function convertTemperature(value, from, to) {
    if (from === to) return value;

    let celsius;
    
    // Convert to Celsius first
    if (from === 'celsius') {
        celsius = value;
    } else if (from === 'fahrenheit') {
        celsius = (value - 32) * 5 / 9;
    } else if (from === 'kelvin') {
        celsius = value - 273.15;
    }

    // Convert from Celsius to target
    if (to === 'celsius') {
        return celsius;
    } else if (to === 'fahrenheit') {
        return (celsius * 9 / 5) + 32;
    } else if (to === 'kelvin') {
        return celsius + 273.15;
    }
}

// Fuel efficiency special conversion
function convertFuelEfficiency(value, from, to) {
    if (from === to) return value;

    // Special handling for liter-100km (inverse relationship)
    if (from === 'liter-100km') {
        if (to === 'liter-100km') return value;
        // Convert from L/100km to km/L first
        const kmLiter = value > 0 ? 100 / value : 0;
        return convertFuelFromKmLiter(kmLiter, to);
    }

    if (to === 'liter-100km') {
        const kmLiter = convertFuelToKmLiter(value, from);
        return kmLiter > 0 ? 100 / kmLiter : 0;
    }

    // Standard conversion through km/L
    const kmLiter = convertFuelToKmLiter(value, from);
    return convertFuelFromKmLiter(kmLiter, to);
}

function convertFuelToKmLiter(value, from) {
    const rates = {
        'mpg-us': 0.425143707,
        'mpg-uk': 0.354006044,
        'km-liter': 1
    };
    return value * rates[from];
}

function convertFuelFromKmLiter(value, to) {
    const rates = {
        'mpg-us': 0.425143707,
        'mpg-uk': 0.354006044,
        'km-liter': 1
    };
    return value / rates[to];
}

// Generic conversion function
function convert(value, from, to, type) {
    if (type === 'temperature') {
        return convertTemperature(value, from, to);
    }
    
    if (type === 'fuel-efficiency') {
        return convertFuelEfficiency(value, from, to);
    }

    const rates = conversionRates[type];
    if (!rates) return value;

    const fromRate = rates[from];
    const toRate = rates[to];

    if (fromRate === undefined || toRate === undefined) return value;

    // Convert to base unit, then to target unit
    const baseValue = value * fromRate;
    return baseValue / toRate;
}

// Setup converter event listeners
function setupConverter(type) {
    const fromValue = document.getElementById(`${type}-from-value`);
    const fromUnit = document.getElementById(`${type}-from-unit`);
    const toValue = document.getElementById(`${type}-to-value`);
    const toUnit = document.getElementById(`${type}-to-unit`);

    function performConversion() {
        const value = parseFloat(fromValue.value);
        const from = fromUnit.value;
        const to = toUnit.value;

        if (isNaN(value)) {
            toValue.value = '';
            return;
        }

        const result = convert(value, from, to, type);
        
        // Format the result
        if (Math.abs(result) < 0.000001 || Math.abs(result) > 1000000) {
            toValue.value = result.toExponential(6);
        } else {
            toValue.value = parseFloat(result.toFixed(10));
        }
    }

    fromValue.addEventListener('input', performConversion);
    fromUnit.addEventListener('change', performConversion);
    toUnit.addEventListener('change', performConversion);

    // Initial conversion
    performConversion();
}

// Initialize all converters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Setup all converters
    const converterTypes = [
        'length', 'weight', 'temp', 'area', 'volume', 'speed', 'time', 'digital',
        'force', 'pressure', 'energy', 'power',
        'fuel', 'flow',
        'luminance', 'illumination',
        'voltage', 'current', 'resistance', 'capacitance', 'inductance', 'frequency',
        'flux', 'field',
        'density', 'viscosity-d', 'viscosity-k',
        'radiation-abs', 'radiation-exp',
        'angle', 'data-transfer', 'typo'
    ];

    converterTypes.forEach(type => {
        setupConverter(type);
    });

    // Setup navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.converter-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
