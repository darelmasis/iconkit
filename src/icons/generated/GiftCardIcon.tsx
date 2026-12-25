import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GiftCardIconLight as GiftCardIconLightClassic, GiftCardIconRegular as GiftCardIconRegularClassic, GiftCardIconSolid as GiftCardIconSolidClassic, GiftCardIconThin as GiftCardIconThinClassic } from "../static/classic/g.js";
import { GiftCardIconDefault as GiftCardIconDefaultDuotone, GiftCardIconLight as GiftCardIconLightDuotone, GiftCardIconRegular as GiftCardIconRegularDuotone, GiftCardIconThin as GiftCardIconThinDuotone } from "../static/duotone/g.js";
import { GiftCardIconLight as GiftCardIconLightSharp, GiftCardIconRegular as GiftCardIconRegularSharp, GiftCardIconSolid as GiftCardIconSolidSharp, GiftCardIconThin as GiftCardIconThinSharp } from "../static/sharp/g.js";
import { GiftCardIconLight as GiftCardIconLightSharpDuotone, GiftCardIconRegular as GiftCardIconRegularSharpDuotone, GiftCardIconSolid as GiftCardIconSolidSharpDuotone, GiftCardIconThin as GiftCardIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GiftCardIconLightClassic,
    "regular": GiftCardIconRegularClassic,
    "solid": GiftCardIconSolidClassic,
    "thin": GiftCardIconThinClassic,
  },
  "duotone": {
    "default": GiftCardIconDefaultDuotone,
    "light": GiftCardIconLightDuotone,
    "regular": GiftCardIconRegularDuotone,
    "thin": GiftCardIconThinDuotone,
  },
  "sharp": {
    "light": GiftCardIconLightSharp,
    "regular": GiftCardIconRegularSharp,
    "solid": GiftCardIconSolidSharp,
    "thin": GiftCardIconThinSharp,
  },
  "sharp-duotone": {
    "light": GiftCardIconLightSharpDuotone,
    "regular": GiftCardIconRegularSharpDuotone,
    "solid": GiftCardIconSolidSharpDuotone,
    "thin": GiftCardIconThinSharpDuotone,
  },
};

export const GiftCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
