import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SocksIconLight as SocksIconLightClassic, SocksIconRegular as SocksIconRegularClassic, SocksIconSolid as SocksIconSolidClassic, SocksIconThin as SocksIconThinClassic } from "../static/classic/s.js";
import { SocksIconDefault as SocksIconDefaultDuotone, SocksIconLight as SocksIconLightDuotone, SocksIconRegular as SocksIconRegularDuotone, SocksIconThin as SocksIconThinDuotone } from "../static/duotone/s.js";
import { SocksIconLight as SocksIconLightSharp, SocksIconRegular as SocksIconRegularSharp, SocksIconSolid as SocksIconSolidSharp, SocksIconThin as SocksIconThinSharp } from "../static/sharp/s.js";
import { SocksIconLight as SocksIconLightSharpDuotone, SocksIconRegular as SocksIconRegularSharpDuotone, SocksIconSolid as SocksIconSolidSharpDuotone, SocksIconThin as SocksIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SocksIconLightClassic,
    "regular": SocksIconRegularClassic,
    "solid": SocksIconSolidClassic,
    "thin": SocksIconThinClassic,
  },
  "duotone": {
    "default": SocksIconDefaultDuotone,
    "light": SocksIconLightDuotone,
    "regular": SocksIconRegularDuotone,
    "thin": SocksIconThinDuotone,
  },
  "sharp": {
    "light": SocksIconLightSharp,
    "regular": SocksIconRegularSharp,
    "solid": SocksIconSolidSharp,
    "thin": SocksIconThinSharp,
  },
  "sharp-duotone": {
    "light": SocksIconLightSharpDuotone,
    "regular": SocksIconRegularSharpDuotone,
    "solid": SocksIconSolidSharpDuotone,
    "thin": SocksIconThinSharpDuotone,
  },
};

export const SocksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
