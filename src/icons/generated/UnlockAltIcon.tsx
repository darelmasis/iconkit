import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnlockAltIconLight as UnlockAltIconLightClassic, UnlockAltIconRegular as UnlockAltIconRegularClassic, UnlockAltIconSolid as UnlockAltIconSolidClassic, UnlockAltIconThin as UnlockAltIconThinClassic } from "../static/classic/u.js";
import { UnlockAltIconDefault as UnlockAltIconDefaultDuotone, UnlockAltIconLight as UnlockAltIconLightDuotone, UnlockAltIconRegular as UnlockAltIconRegularDuotone, UnlockAltIconThin as UnlockAltIconThinDuotone } from "../static/duotone/u.js";
import { UnlockAltIconLight as UnlockAltIconLightSharp, UnlockAltIconRegular as UnlockAltIconRegularSharp, UnlockAltIconSolid as UnlockAltIconSolidSharp, UnlockAltIconThin as UnlockAltIconThinSharp } from "../static/sharp/u.js";
import { UnlockAltIconLight as UnlockAltIconLightSharpDuotone, UnlockAltIconRegular as UnlockAltIconRegularSharpDuotone, UnlockAltIconSolid as UnlockAltIconSolidSharpDuotone, UnlockAltIconThin as UnlockAltIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnlockAltIconLightClassic,
    "regular": UnlockAltIconRegularClassic,
    "solid": UnlockAltIconSolidClassic,
    "thin": UnlockAltIconThinClassic,
  },
  "duotone": {
    "default": UnlockAltIconDefaultDuotone,
    "light": UnlockAltIconLightDuotone,
    "regular": UnlockAltIconRegularDuotone,
    "thin": UnlockAltIconThinDuotone,
  },
  "sharp": {
    "light": UnlockAltIconLightSharp,
    "regular": UnlockAltIconRegularSharp,
    "solid": UnlockAltIconSolidSharp,
    "thin": UnlockAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnlockAltIconLightSharpDuotone,
    "regular": UnlockAltIconRegularSharpDuotone,
    "solid": UnlockAltIconSolidSharpDuotone,
    "thin": UnlockAltIconThinSharpDuotone,
  },
};

export const UnlockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
