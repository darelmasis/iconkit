import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxOpenIconLight as BoxOpenIconLightClassic, BoxOpenIconRegular as BoxOpenIconRegularClassic, BoxOpenIconSolid as BoxOpenIconSolidClassic, BoxOpenIconThin as BoxOpenIconThinClassic } from "../static/classic/b.js";
import { BoxOpenIconDefault as BoxOpenIconDefaultDuotone, BoxOpenIconLight as BoxOpenIconLightDuotone, BoxOpenIconRegular as BoxOpenIconRegularDuotone, BoxOpenIconThin as BoxOpenIconThinDuotone } from "../static/duotone/b.js";
import { BoxOpenIconLight as BoxOpenIconLightSharp, BoxOpenIconRegular as BoxOpenIconRegularSharp, BoxOpenIconSolid as BoxOpenIconSolidSharp, BoxOpenIconThin as BoxOpenIconThinSharp } from "../static/sharp/b.js";
import { BoxOpenIconLight as BoxOpenIconLightSharpDuotone, BoxOpenIconRegular as BoxOpenIconRegularSharpDuotone, BoxOpenIconSolid as BoxOpenIconSolidSharpDuotone, BoxOpenIconThin as BoxOpenIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxOpenIconLightClassic,
    "regular": BoxOpenIconRegularClassic,
    "solid": BoxOpenIconSolidClassic,
    "thin": BoxOpenIconThinClassic,
  },
  "duotone": {
    "default": BoxOpenIconDefaultDuotone,
    "light": BoxOpenIconLightDuotone,
    "regular": BoxOpenIconRegularDuotone,
    "thin": BoxOpenIconThinDuotone,
  },
  "sharp": {
    "light": BoxOpenIconLightSharp,
    "regular": BoxOpenIconRegularSharp,
    "solid": BoxOpenIconSolidSharp,
    "thin": BoxOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxOpenIconLightSharpDuotone,
    "regular": BoxOpenIconRegularSharpDuotone,
    "solid": BoxOpenIconSolidSharpDuotone,
    "thin": BoxOpenIconThinSharpDuotone,
  },
};

export const BoxOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
