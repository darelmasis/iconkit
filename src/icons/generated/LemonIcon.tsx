import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LemonIconLight as LemonIconLightClassic, LemonIconRegular as LemonIconRegularClassic, LemonIconSolid as LemonIconSolidClassic, LemonIconThin as LemonIconThinClassic } from "../static/classic/l.js";
import { LemonIconDefault as LemonIconDefaultDuotone, LemonIconLight as LemonIconLightDuotone, LemonIconRegular as LemonIconRegularDuotone, LemonIconThin as LemonIconThinDuotone } from "../static/duotone/l.js";
import { LemonIconLight as LemonIconLightSharp, LemonIconRegular as LemonIconRegularSharp, LemonIconSolid as LemonIconSolidSharp, LemonIconThin as LemonIconThinSharp } from "../static/sharp/l.js";
import { LemonIconLight as LemonIconLightSharpDuotone, LemonIconRegular as LemonIconRegularSharpDuotone, LemonIconSolid as LemonIconSolidSharpDuotone, LemonIconThin as LemonIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LemonIconLightClassic,
    "regular": LemonIconRegularClassic,
    "solid": LemonIconSolidClassic,
    "thin": LemonIconThinClassic,
  },
  "duotone": {
    "default": LemonIconDefaultDuotone,
    "light": LemonIconLightDuotone,
    "regular": LemonIconRegularDuotone,
    "thin": LemonIconThinDuotone,
  },
  "sharp": {
    "light": LemonIconLightSharp,
    "regular": LemonIconRegularSharp,
    "solid": LemonIconSolidSharp,
    "thin": LemonIconThinSharp,
  },
  "sharp-duotone": {
    "light": LemonIconLightSharpDuotone,
    "regular": LemonIconRegularSharpDuotone,
    "solid": LemonIconSolidSharpDuotone,
    "thin": LemonIconThinSharpDuotone,
  },
};

export const LemonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
