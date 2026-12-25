import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaucetDripIconLight as FaucetDripIconLightClassic, FaucetDripIconRegular as FaucetDripIconRegularClassic, FaucetDripIconSolid as FaucetDripIconSolidClassic, FaucetDripIconThin as FaucetDripIconThinClassic } from "../static/classic/f.js";
import { FaucetDripIconDefault as FaucetDripIconDefaultDuotone, FaucetDripIconLight as FaucetDripIconLightDuotone, FaucetDripIconRegular as FaucetDripIconRegularDuotone, FaucetDripIconThin as FaucetDripIconThinDuotone } from "../static/duotone/f.js";
import { FaucetDripIconLight as FaucetDripIconLightSharp, FaucetDripIconRegular as FaucetDripIconRegularSharp, FaucetDripIconSolid as FaucetDripIconSolidSharp, FaucetDripIconThin as FaucetDripIconThinSharp } from "../static/sharp/f.js";
import { FaucetDripIconLight as FaucetDripIconLightSharpDuotone, FaucetDripIconRegular as FaucetDripIconRegularSharpDuotone, FaucetDripIconSolid as FaucetDripIconSolidSharpDuotone, FaucetDripIconThin as FaucetDripIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaucetDripIconLightClassic,
    "regular": FaucetDripIconRegularClassic,
    "solid": FaucetDripIconSolidClassic,
    "thin": FaucetDripIconThinClassic,
  },
  "duotone": {
    "default": FaucetDripIconDefaultDuotone,
    "light": FaucetDripIconLightDuotone,
    "regular": FaucetDripIconRegularDuotone,
    "thin": FaucetDripIconThinDuotone,
  },
  "sharp": {
    "light": FaucetDripIconLightSharp,
    "regular": FaucetDripIconRegularSharp,
    "solid": FaucetDripIconSolidSharp,
    "thin": FaucetDripIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaucetDripIconLightSharpDuotone,
    "regular": FaucetDripIconRegularSharpDuotone,
    "solid": FaucetDripIconSolidSharpDuotone,
    "thin": FaucetDripIconThinSharpDuotone,
  },
};

export const FaucetDripIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
