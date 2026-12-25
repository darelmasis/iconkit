import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PretzelIconLight as PretzelIconLightClassic, PretzelIconRegular as PretzelIconRegularClassic, PretzelIconSolid as PretzelIconSolidClassic, PretzelIconThin as PretzelIconThinClassic } from "../static/classic/p.js";
import { PretzelIconDefault as PretzelIconDefaultDuotone, PretzelIconLight as PretzelIconLightDuotone, PretzelIconRegular as PretzelIconRegularDuotone, PretzelIconThin as PretzelIconThinDuotone } from "../static/duotone/p.js";
import { PretzelIconLight as PretzelIconLightSharp, PretzelIconRegular as PretzelIconRegularSharp, PretzelIconSolid as PretzelIconSolidSharp, PretzelIconThin as PretzelIconThinSharp } from "../static/sharp/p.js";
import { PretzelIconLight as PretzelIconLightSharpDuotone, PretzelIconRegular as PretzelIconRegularSharpDuotone, PretzelIconSolid as PretzelIconSolidSharpDuotone, PretzelIconThin as PretzelIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PretzelIconLightClassic,
    "regular": PretzelIconRegularClassic,
    "solid": PretzelIconSolidClassic,
    "thin": PretzelIconThinClassic,
  },
  "duotone": {
    "default": PretzelIconDefaultDuotone,
    "light": PretzelIconLightDuotone,
    "regular": PretzelIconRegularDuotone,
    "thin": PretzelIconThinDuotone,
  },
  "sharp": {
    "light": PretzelIconLightSharp,
    "regular": PretzelIconRegularSharp,
    "solid": PretzelIconSolidSharp,
    "thin": PretzelIconThinSharp,
  },
  "sharp-duotone": {
    "light": PretzelIconLightSharpDuotone,
    "regular": PretzelIconRegularSharpDuotone,
    "solid": PretzelIconSolidSharpDuotone,
    "thin": PretzelIconThinSharpDuotone,
  },
};

export const PretzelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
