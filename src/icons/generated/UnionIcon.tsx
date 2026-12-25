import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnionIconLight as UnionIconLightClassic, UnionIconRegular as UnionIconRegularClassic, UnionIconSolid as UnionIconSolidClassic, UnionIconThin as UnionIconThinClassic } from "../static/classic/u.js";
import { UnionIconLight as UnionIconLightDuotone, UnionIconRegular as UnionIconRegularDuotone, UnionIconThin as UnionIconThinDuotone } from "../static/duotone/u.js";
import { UnionIconLight as UnionIconLightSharp, UnionIconRegular as UnionIconRegularSharp, UnionIconSolid as UnionIconSolidSharp, UnionIconThin as UnionIconThinSharp } from "../static/sharp/u.js";
import { UnionIconLight as UnionIconLightSharpDuotone, UnionIconRegular as UnionIconRegularSharpDuotone, UnionIconThin as UnionIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnionIconLightClassic,
    "regular": UnionIconRegularClassic,
    "solid": UnionIconSolidClassic,
    "thin": UnionIconThinClassic,
  },
  "duotone": {
    "light": UnionIconLightDuotone,
    "regular": UnionIconRegularDuotone,
    "thin": UnionIconThinDuotone,
  },
  "sharp": {
    "light": UnionIconLightSharp,
    "regular": UnionIconRegularSharp,
    "solid": UnionIconSolidSharp,
    "thin": UnionIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnionIconLightSharpDuotone,
    "regular": UnionIconRegularSharpDuotone,
    "thin": UnionIconThinSharpDuotone,
  },
};

export const UnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
