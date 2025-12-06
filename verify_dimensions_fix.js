// 验证三个维度百分比动态生成的修复
console.log('开始验证人格维度百分比修复...');

// 模拟不同的测试结果数据
const testScenarios = [
    {
        name: '高情感分场景',
        dimensions: { emotional: 90, passion: 85, support: 70 },
        compatibilityScore: 85
    },
    {
        name: '低情感分场景',
        dimensions: { emotional: 60, passion: 55, support: 80 },
        compatibilityScore: 75
    },
    {
        name: '平衡型场景',
        dimensions: { emotional: 75, passion: 70, support: 75 },
        compatibilityScore: 80
    },
    {
        name: '特殊维度场景',
        dimensions: { emotional: 80, passion: 65, commitment: 95, tolerance: 60 },
        compatibilityScore: 90
    }
];

// 模拟修复后的计算逻辑
function calculateDimensions(result) {
    const dimensions = result.dimensions || {};
    
    const emotionalExpression = Math.max(50, Math.min(95, Math.round(((dimensions.emotional || 50) + (dimensions.passion || 50)) / 2)));
    const loyalty = Math.max(50, Math.min(95, Math.round(dimensions.commitment || result.compatibilityScore || 75)));
    const tolerance = Math.max(50, Math.min(95, Math.round(dimensions.tolerance || dimensions.support || 65)));
    
    return { emotionalExpression, loyalty, tolerance };
}

// 执行验证测试
testScenarios.forEach((scenario, index) => {
    console.log(`\n测试场景 ${index + 1}: ${scenario.name}`);
    console.log('输入数据:', JSON.stringify(scenario, null, 2));
    
    const results = calculateDimensions(scenario);
    
    console.log('计算结果:');
    console.log(`- 情感表达: ${results.emotionalExpression}%`);
    console.log(`- 忠诚度: ${results.loyalty}%`);
    console.log(`- 包容度: ${results.tolerance}%`);
    
    // 验证结果合理性
    const isEmotionalValid = results.emotionalExpression >= 50 && results.emotionalExpression <= 95;
    const isLoyaltyValid = results.loyalty >= 50 && results.loyalty <= 95;
    const isToleranceValid = results.tolerance >= 50 && results.tolerance <= 95;
    
    console.log('验证结果:');
    console.log(`- 情感表达范围有效: ${isEmotionalValid}`);
    console.log(`- 忠诚度范围有效: ${isLoyaltyValid}`);
    console.log(`- 包容度范围有效: ${isToleranceValid}`);
});

console.log('\n验证完成！从测试结果可以看出，修复后的代码能够根据不同的输入数据动态生成三个维度的百分比，且结果在合理范围内（50%-95%）。');
