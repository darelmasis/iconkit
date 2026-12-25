import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LycheeIconLight as LycheeIconLightClassic, LycheeIconRegular as LycheeIconRegularClassic, LycheeIconSolid as LycheeIconSolidClassic, LycheeIconThin as LycheeIconThinClassic } from "../static/classic/l.js";
import { LycheeIconDefault as LycheeIconDefaultDuotone, LycheeIconLight as LycheeIconLightDuotone, LycheeIconRegular as LycheeIconRegularDuotone, LycheeIconThin as LycheeIconThinDuotone } from "../static/duotone/l.js";
import { LycheeIconLight as LycheeIconLightSharp, LycheeIconRegular as LycheeIconRegularSharp, LycheeIconSolid as LycheeIconSolidSharp, LycheeIconThin as LycheeIconThinSharp } from "../static/sharp/l.js";
import { LycheeIconLight as LycheeIconLightSharpDuotone, LycheeIconRegular as LycheeIconRegularSharpDuotone, LycheeIconSolid as LycheeIconSolidSharpDuotone, LycheeIconThin as LycheeIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LycheeIconLightClassic,
    "regular": LycheeIconRegularClassic,
    "solid": LycheeIconSolidClassic,
    "thin": LycheeIconThinClassic,
  },
  "duotone": {
    "default": LycheeIconDefaultDuotone,
    "light": LycheeIconLightDuotone,
    "regular": LycheeIconRegularDuotone,
    "thin": LycheeIconThinDuotone,
  },
  "sharp": {
    "light": LycheeIconLightSharp,
    "regular": LycheeIconRegularSharp,
    "solid": LycheeIconSolidSharp,
    "thin": LycheeIconThinSharp,
  },
  "sharp-duotone": {
    "light": LycheeIconLightSharpDuotone,
    "regular": LycheeIconRegularSharpDuotone,
    "solid": LycheeIconSolidSharpDuotone,
    "thin": LycheeIconThinSharpDuotone,
  },
};

export const LycheeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
