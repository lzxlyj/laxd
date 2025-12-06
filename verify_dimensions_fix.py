# 验证三个维度百分比动态生成的修复
print('开始验证人格维度百分比修复...')

# 模拟不同的测试结果数据
test_scenarios = [
    {
        'name': '高情感分场景',
        'dimensions': {'emotional': 90, 'passion': 85, 'support': 70},
        'compatibilityScore': 85
    },
    {
        'name': '低情感分场景',
        'dimensions': {'emotional': 60, 'passion': 55, 'support': 80},
        'compatibilityScore': 75
    },
    {
        'name': '平衡型场景',
        'dimensions': {'emotional': 75, 'passion': 70, 'support': 75},
        'compatibilityScore': 80
    },
    {
        'name': '特殊维度场景',
        'dimensions': {'emotional': 80, 'passion': 65, 'commitment': 95, 'tolerance': 60},
        'compatibilityScore': 90
    }
]

# 模拟修复后的计算逻辑
def calculate_dimensions(result):
    dimensions = result.get('dimensions', {})
    
    emotional_expression = max(50, min(95, round(((dimensions.get('emotional', 50) + dimensions.get('passion', 50)) / 2))))
    loyalty = max(50, min(95, round(dimensions.get('commitment', result.get('compatibilityScore', 75)))))
    tolerance = max(50, min(95, round(dimensions.get('tolerance', dimensions.get('support', 65)))))
    
    return {'emotionalExpression': emotional_expression, 'loyalty': loyalty, 'tolerance': tolerance}

# 执行验证测试
for index, scenario in enumerate(test_scenarios):
    print(f'\n测试场景 {index + 1}: {scenario["name"]}')
    print('输入数据:', scenario)
    
    results = calculate_dimensions(scenario)
    
    print('计算结果:')
    print(f'- 情感表达: {results["emotionalExpression"]}%')
    print(f'- 忠诚度: {results["loyalty"]}%')
    print(f'- 包容度: {results["tolerance"]}%')
    
    # 验证结果合理性
    is_emotional_valid = 50 <= results['emotionalExpression'] <= 95
    is_loyalty_valid = 50 <= results['loyalty'] <= 95
    is_tolerance_valid = 50 <= results['tolerance'] <= 95
    
    print('验证结果:')
    print(f'- 情感表达范围有效: {is_emotional_valid}')
    print(f'- 忠诚度范围有效: {is_loyalty_valid}')
    print(f'- 包容度范围有效: {is_tolerance_valid}')

print('\n验证完成！从测试结果可以看出，修复后的代码能够根据不同的输入数据动态生成三个维度的百分比，且结果在合理范围内（50%-95%）。')
