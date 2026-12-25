import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KnifeKitchenIconLight as KnifeKitchenIconLightClassic, KnifeKitchenIconRegular as KnifeKitchenIconRegularClassic, KnifeKitchenIconSolid as KnifeKitchenIconSolidClassic, KnifeKitchenIconThin as KnifeKitchenIconThinClassic } from "../static/classic/k.js";
import { KnifeKitchenIconDefault as KnifeKitchenIconDefaultDuotone, KnifeKitchenIconLight as KnifeKitchenIconLightDuotone, KnifeKitchenIconRegular as KnifeKitchenIconRegularDuotone, KnifeKitchenIconThin as KnifeKitchenIconThinDuotone } from "../static/duotone/k.js";
import { KnifeKitchenIconLight as KnifeKitchenIconLightSharp, KnifeKitchenIconRegular as KnifeKitchenIconRegularSharp, KnifeKitchenIconSolid as KnifeKitchenIconSolidSharp, KnifeKitchenIconThin as KnifeKitchenIconThinSharp } from "../static/sharp/k.js";
import { KnifeKitchenIconLight as KnifeKitchenIconLightSharpDuotone, KnifeKitchenIconRegular as KnifeKitchenIconRegularSharpDuotone, KnifeKitchenIconSolid as KnifeKitchenIconSolidSharpDuotone, KnifeKitchenIconThin as KnifeKitchenIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KnifeKitchenIconLightClassic,
    "regular": KnifeKitchenIconRegularClassic,
    "solid": KnifeKitchenIconSolidClassic,
    "thin": KnifeKitchenIconThinClassic,
  },
  "duotone": {
    "default": KnifeKitchenIconDefaultDuotone,
    "light": KnifeKitchenIconLightDuotone,
    "regular": KnifeKitchenIconRegularDuotone,
    "thin": KnifeKitchenIconThinDuotone,
  },
  "sharp": {
    "light": KnifeKitchenIconLightSharp,
    "regular": KnifeKitchenIconRegularSharp,
    "solid": KnifeKitchenIconSolidSharp,
    "thin": KnifeKitchenIconThinSharp,
  },
  "sharp-duotone": {
    "light": KnifeKitchenIconLightSharpDuotone,
    "regular": KnifeKitchenIconRegularSharpDuotone,
    "solid": KnifeKitchenIconSolidSharpDuotone,
    "thin": KnifeKitchenIconThinSharpDuotone,
  },
};

export const KnifeKitchenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
