import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillIconLight as MoneyBillIconLightClassic, MoneyBillIconRegular as MoneyBillIconRegularClassic, MoneyBillIconSolid as MoneyBillIconSolidClassic, MoneyBillIconThin as MoneyBillIconThinClassic } from "../static/classic/m.js";
import { MoneyBillIconDefault as MoneyBillIconDefaultDuotone, MoneyBillIconLight as MoneyBillIconLightDuotone, MoneyBillIconRegular as MoneyBillIconRegularDuotone, MoneyBillIconThin as MoneyBillIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillIconDuoRegular as MoneyBillIconDuoRegularJelly, MoneyBillIconFillRegular as MoneyBillIconFillRegularJelly, MoneyBillIconRegular as MoneyBillIconRegularJelly } from "../static/jelly/m.js";
import { MoneyBillIconLight as MoneyBillIconLightSharp, MoneyBillIconRegular as MoneyBillIconRegularSharp, MoneyBillIconSolid as MoneyBillIconSolidSharp, MoneyBillIconThin as MoneyBillIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillIconLight as MoneyBillIconLightSharpDuotone, MoneyBillIconRegular as MoneyBillIconRegularSharpDuotone, MoneyBillIconSolid as MoneyBillIconSolidSharpDuotone, MoneyBillIconThin as MoneyBillIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MoneyBillIconDuoSemibold as MoneyBillIconDuoSemiboldUtility, MoneyBillIconFillSemibold as MoneyBillIconFillSemiboldUtility, MoneyBillIconSemibold as MoneyBillIconSemiboldUtility } from "../static/utility/m.js";
import { MoneyBillIconSemibold as MoneyBillIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillIconLightClassic,
    "regular": MoneyBillIconRegularClassic,
    "solid": MoneyBillIconSolidClassic,
    "thin": MoneyBillIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillIconDefaultDuotone,
    "light": MoneyBillIconLightDuotone,
    "regular": MoneyBillIconRegularDuotone,
    "thin": MoneyBillIconThinDuotone,
  },
  "jelly": {
    "duo-regular": MoneyBillIconDuoRegularJelly,
    "fill-regular": MoneyBillIconFillRegularJelly,
    "regular": MoneyBillIconRegularJelly,
  },
  "sharp": {
    "light": MoneyBillIconLightSharp,
    "regular": MoneyBillIconRegularSharp,
    "solid": MoneyBillIconSolidSharp,
    "thin": MoneyBillIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillIconLightSharpDuotone,
    "regular": MoneyBillIconRegularSharpDuotone,
    "solid": MoneyBillIconSolidSharpDuotone,
    "thin": MoneyBillIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": MoneyBillIconDuoSemiboldUtility,
    "fill-semibold": MoneyBillIconFillSemiboldUtility,
    "semibold": MoneyBillIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MoneyBillIconSemiboldWhiteboard,
  },
};

export const MoneyBillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
