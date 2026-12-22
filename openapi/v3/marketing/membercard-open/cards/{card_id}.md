# 查询、修改及删除会员卡模板信息 {#mix}

## 查询会员卡模板信息 {#get}

通过此接口可查询指定会员卡模板的所有信息

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| card_id {data-required} | string | 会员卡id

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->marketing->membercardOpen->cards->_card_id_->getAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/marketing/membercard-open/cards/{card_id}')->getAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/marketing/membercard-open/cards/{card_id}']->getAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->marketing->membercardOpen->cards->_card_id_->get([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/marketing/membercard-open/cards/{card_id}')->get([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/marketing/membercard-open/cards/{card_id}']->get([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| card_id {data-required} | string | 会员卡id
| create_time | string | 创建时间
| update_time | string | 更新时间
| remain_quantity | integer | 剩余库存
| status | string | 会员卡状态<br/>`NOT_APPROVE` \| `APPROVE_FAIL` \| `APPROVED` \| `DELETED` 枚举值之一
| brand {data-required} | object {data-tooltip="对应PHP的array"} | 品牌信息
| brand_id {data-required data-indent=1} | string | 品牌id
| display_name {data-required data-indent=1} | string | 品牌展示名称
| appid {data-required} | string | 商户AppId
| logo_url {data-required} | string | 会员卡logo
| title {data-required} | string | 卡名称
| background_picture_url {data-required} | string | 会员卡背景图
| description {data-required} | string | 使用须知
| service_phone | string | 服务电话
| code_type {data-required} | string | 会员码型<br/>`BAR_CODE` \| `QRCODE` \| `BAR_CODE_AND_QRCODE` \| `NONE_CODE` 枚举值之一
| total_quantity | integer | 会员卡总库存
| date_information {data-required} | object {data-tooltip="对应PHP的array"} | 有效期
| type {data-required data-indent=1} | string | 有效期类型<br/>`FIX_TIME_RANGE` \| `FIX_TERM` \| `PERMANENT` 枚举值之一
| available_begin_time {data-indent=1} | string | 有效期开始时间
| available_end_time {data-indent=1} | string | 有效期结束时间
| available_day_after_receive {data-indent=1} | integer | 生效后N天内有效
| wait_days_after_receive {data-indent=1} | integer | 领取后N天开始生效
| code_mode {data-required} | string | 会员卡code分配类型<br/>`SYSTEM_ALLOCATE` \| `MERCHANT_DEPOSIT` \| `REAL_TIME` 枚举值之一
| need_display_level | boolean | 是否展示会员等级
| init_level | string | 会员初始等级
| out_request_no {data-required} | string | 商户请求单号
| balance_information | object {data-tooltip="对应PHP的array"} | 储值信息
| need_balance {data-indent=1} | boolean | 是否支持储值
| balance_appid {data-indent=1} | string | 储值小程序appid
| balance_path {data-indent=1} | string | 储值小程序path
| balance_url {data-indent=1} | string | 储值url
| user_information_form | object {data-tooltip="对应PHP的array"} | 开卡信息
| common_field_list {data-indent=1} | string[] | 平台提供的通用开卡信息字段<br/>`USER_FORM_FLAG_MOBILE` \| `USER_FORM_FLAG_SEX` \| `USER_FORM_FLAG_NAME` \| `USER_FORM_FLAG_BIRTHDAY` \| `USER_FORM_FLAG_ADDRESS` \| `USER_FORM_FLAG_EMAIL` \| `USER_FORM_FLAG_CITY` \| `USER_FORM_FLAG_IDENTITY` 枚举值之一
| custom_field_list {data-indent=1} | object[] {data-tooltip="对应PHP的array"} | 商户自定义的开卡信息字段
| type {data-indent=2} | string | 商户自定义的开卡信息字段类型<br/>`TEXT` \| `SELECT` \| `RADIO` \| `CHECK_BOX` 枚举值之一
| name {data-indent=2} | string | 字段名称
| values {data-indent=2} | string[] | 字段值
| can_modify_after_activate {data-indent=1} | boolean | 是否允许修改
| additional_statement | object {data-tooltip="对应PHP的array"} | 商户补充声明
| title {data-indent=1} | string | 标题
| url {data-indent=1} | string | 跳转url
| appid {data-indent=1} | string | 跳转小程序appid
| path {data-indent=1} | string | 跳转小程序path
| bonus | object {data-tooltip="对应PHP的array"} | 会员积分
| init_bonus {data-required data-indent=1} | integer | 会员初始积分值
| bonus_value_word {data-required data-indent=1} | string | 积分值文案
| bonus_cost_title {data-indent=1} | string | 积分价值项标题
| bonus_cost_word {data-required data-indent=1} | string | 积分价值项文案
| bonus_jump_word {data-indent=1} | string | 积分跳转文案
| bonus_jump_appid {data-indent=1} | string | 积分跳转AppID
| bonus_jump_path {data-indent=1} | string | 积分跳转path
| bonus_support_appid {data-indent=1} | string | 自助积分跳转AppID
| bonus_support_path {data-indent=1} | string | 自助积分跳转path
| favor | object {data-tooltip="对应PHP的array"} | 会员优惠
| show_coupon {data-required data-indent=1} | boolean | 是否展示优惠券
| member_price_word {data-indent=1} | string | 会员专享价文案
| member_price_appid {data-indent=1} | string | 会员专享价跳转AppID
| member_price_path {data-indent=1} | string | 会员专享价跳转path
| service_modules | object[] {data-tooltip="对应PHP的array"} | 会员服务项
| service_module_id {data-required data-indent=1} | string | 会员服务项id
| jump_miniprogram {data-indent=1} | object {data-tooltip="对应PHP的array"} | 跳转小程序
| appid {data-required data-indent=2} | string | 小程序AppID
| path {data-required data-indent=2} | string | 小程序path
| fapiao | object {data-tooltip="对应PHP的array"} | 会员发票
| fapiao_jump_word {data-indent=1} | string | 发票跳转文案
| fapiao_jump_appid {data-indent=1} | string | 发票跳转AppID
| fapiao_jump_path {data-indent=1} | string | 发票跳转path
| guide | object {data-tooltip="对应PHP的array"} | 客服信息
| staff_name {data-required data-indent=1} | string | 联系人名字
| head_image_url {data-required data-indent=1} | string | 联系人头像
| contact_information_name {data-indent=1} | string | 联系方式
| contact_information_value {data-indent=1} | string | 联系信息值
| phone_number {data-indent=1} | string | 联系电话
| need_dynamic_code | boolean | 是否启用动态码

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012547650) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012709168)

## 修改会员卡模板信息 {#patch}

通过此接口可更新会员卡的信息，包括基本信息、储值信息、开卡信息、补充说明

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| card_id {data-required} | string | 会员卡id
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| appid {data-indent=1} | string | 商户AppId
| logo_url {data-indent=1} | string | 会员卡logo
| title {data-indent=1} | string | 卡名称
| background_picture_url {data-indent=1} | string | 会员卡背景图
| description {data-indent=1} | string | 使用须知
| service_phone {data-indent=1} | string | 服务电话
| total_quantity {data-indent=1} | integer | 会员卡总库存
| date_information {data-indent=1} | object {data-tooltip="对应PHP的array"} | 有效期
| type {data-required data-indent=2} | string | 有效期类型<br/>`FIX_TIME_RANGE` \| `FIX_TERM` \| `PERMANENT` 枚举值之一
| available_end_time {data-indent=2} | string | 有效期结束时间
| available_day_after_receive {data-indent=2} | integer | 生效后N天内有效
| wait_days_after_receive {data-indent=2} | integer | 领取后N天开始生效
| available_begin_time {data-indent=2} | string | 有效期开始时间
| init_level {data-indent=1} | string | 会员初始等级
| balance_information {data-indent=1} | object {data-tooltip="对应PHP的array"} | 储值信息
| need_balance {data-indent=2} | boolean | 是否支持储值
| balance_appid {data-indent=2} | string | 储值小程序appid
| balance_path {data-indent=2} | string | 储值小程序path
| balance_url {data-indent=2} | string | 储值url
| user_information_form {data-indent=1} | object {data-tooltip="对应PHP的array"} | 开卡信息
| can_modify_after_activate {data-indent=2} | boolean | 是否允许修改
| common_field_list {data-indent=2} | string[] | 平台提供的通用开卡信息字段<br/>`USER_FORM_FLAG_MOBILE` \| `USER_FORM_FLAG_SEX` \| `USER_FORM_FLAG_NAME` \| `USER_FORM_FLAG_BIRTHDAY` \| `USER_FORM_FLAG_ADDRESS` \| `USER_FORM_FLAG_EMAIL` \| `USER_FORM_FLAG_CITY` 枚举值之一
| custom_field_list {data-indent=2} | object[] {data-tooltip="对应PHP的array"} | 商户自定义的开卡信息字段
| type {data-indent=3} | string | 商户自定义的开卡信息字段类型<br/>`TEXT` \| `SELECT` \| `RADIO` \| `CHECK_BOX` 枚举值之一
| name {data-indent=3} | string | 字段名称
| values {data-indent=3} | string[] | 字段值
| additional_statement {data-indent=1} | object {data-tooltip="对应PHP的array"} | 商户补充声明
| title {data-indent=2} | string | 标题
| url {data-indent=2} | string | 跳转url
| appid {data-indent=2} | string | 跳转小程序appid
| path {data-indent=2} | string | 跳转小程序path
| code_mode {data-indent=1} | string | 会员卡code分配类型<br/>`SYSTEM_ALLOCATE` \| `MERCHANT_DEPOSIT` \| `REAL_TIME` 枚举值之一
| code_type {data-indent=1} | string | 会员码型<br/>`BAR_CODE` \| `QRCODE` \| `BAR_CODE_AND_QRCODE` \| `NONE_CODE` 枚举值之一
| need_dynamic_code {data-indent=1} | boolean | 是否启用动态码

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->marketing->membercardOpen->cards->_card_id_->patchAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/marketing/membercard-open/cards/{card_id}')->patchAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [异步属性式]
$instance['v3/marketing/membercard-open/cards/{card_id}']->patchAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->marketing->membercardOpen->cards->_card_id_->patch([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
]);
print_r($response->getStatusCode() === 204);
```

```php [同步声明式]
$response = $instance->chain('v3/marketing/membercard-open/cards/{card_id}')->patch([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
]);
print_r($response->getStatusCode() === 204);
```

```php [同步属性式]
$response = $instance['v3/marketing/membercard-open/cards/{card_id}']->patch([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
  'json' => [
    'appid'                  => 'wxea9c30890f48d5ae',
    'logo_url'               => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'title'                  => '微信支付测试卡',
    'background_picture_url' => 'https://wxpaylogo.qpic.cn/wxpaylogo/xxxxx/0',
    'description'            => '使用本会员卡表示你同意xxx公司的协议，最终解释权归xxx公司所有',
    'service_phone'          => '010-8877xxxx',
    'total_quantity'         => 5000000,
    'date_information'       => [
      'type'                        => 'FIX_TIME_RANGE',
      'available_end_time'          => '2030-05-20T13:29:35.120+08:00',
      'available_day_after_receive' => 200,
      'wait_days_after_receive'     => 2,
      'available_begin_time'        => '2020-05-20T13:29:35.120+08:00',
    ],
    'init_level'             => '白银会员',
    'balance_information'    => [
      'need_balance'  => true,
      'balance_appid' => 'wxea9c30890f48d5ae',
      'balance_path'  => 'pages/balance/balance',
      'balance_url'   => 'https://xxx.com',
    ],
    'user_information_form'  => [
      'can_modify_after_activate' => true,
      'common_field_list'         => ['USER_FORM_FLAG_MOBILE'],
      'custom_field_list'         => [[
        'type'   => 'TEXT',
        'name'   => '喜欢的运动',
        'values' => ['string'],
      ],],
    ],
    'additional_statement'   => [
      'title' => 'xxx会员卡使用须知',
      'url'   => 'https://xxx.111.com',
      'appid' => 'wxea9c30890f48d5ae',
      'path'  => 'pages/statement/statement',
    ],
    'code_mode'              => 'SYSTEM_ALLOCATE',
    'code_type'              => 'BAR_CODE',
    'need_dynamic_code'      => true,
  ],
]);
print_r($response->getStatusCode() === 204);
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| 空字符串(无返回内容) {align=center colspan=3}

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012549567) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012709882)

## 删除会员卡模板 {#delete}

商户可调用此api删除会员卡。删除后，商家将无法通过任何渠道再投放该会员卡。

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| card_id {data-required} | string | 会员卡id

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->marketing->membercardOpen->cards->_card_id_->deleteAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/marketing/membercard-open/cards/{card_id}')->deleteAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [异步属性式]
$instance['v3/marketing/membercard-open/cards/{card_id}']->deleteAsync([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r($response->getStatusCode() === 204);
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->marketing->membercardOpen->cards->_card_id_->delete([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r($response->getStatusCode() === 204);
```

```php [同步声明式]
$response = $instance->chain('v3/marketing/membercard-open/cards/{card_id}')->delete([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r($response->getStatusCode() === 204);
```

```php [同步属性式]
$response = $instance['v3/marketing/membercard-open/cards/{card_id}']->delete([
  'card_id' => 'pbLatjvWOibDc5-TBnbUk1pD12o0',
]);
print_r($response->getStatusCode() === 204);
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| 空字符串(无返回内容) {align=center colspan=3}

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012549682) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012726840)
