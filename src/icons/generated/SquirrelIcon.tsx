import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquirrelIconLight as SquirrelIconLightClassic, SquirrelIconRegular as SquirrelIconRegularClassic, SquirrelIconSolid as SquirrelIconSolidClassic, SquirrelIconThin as SquirrelIconThinClassic } from "../static/classic/s.js";
import { SquirrelIconDefault as SquirrelIconDefaultDuotone, SquirrelIconLight as SquirrelIconLightDuotone, SquirrelIconRegular as SquirrelIconRegularDuotone, SquirrelIconThin as SquirrelIconThinDuotone } from "../static/duotone/s.js";
import { SquirrelIconLight as SquirrelIconLightSharp, SquirrelIconRegular as SquirrelIconRegularSharp, SquirrelIconSolid as SquirrelIconSolidSharp, SquirrelIconThin as SquirrelIconThinSharp } from "../static/sharp/s.js";
import { SquirrelIconLight as SquirrelIconLightSharpDuotone, SquirrelIconRegular as SquirrelIconRegularSharpDuotone, SquirrelIconSolid as SquirrelIconSolidSharpDuotone, SquirrelIconThin as SquirrelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquirrelIconLightClassic,
    "regular": SquirrelIconRegularClassic,
    "solid": SquirrelIconSolidClassic,
    "thin": SquirrelIconThinClassic,
  },
  "duotone": {
    "default": SquirrelIconDefaultDuotone,
    "light": SquirrelIconLightDuotone,
    "regular": SquirrelIconRegularDuotone,
    "thin": SquirrelIconThinDuotone,
  },
  "sharp": {
    "light": SquirrelIconLightSharp,
    "regular": SquirrelIconRegularSharp,
    "solid": SquirrelIconSolidSharp,
    "thin": SquirrelIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquirrelIconLightSharpDuotone,
    "regular": SquirrelIconRegularSharpDuotone,
    "solid": SquirrelIconSolidSharpDuotone,
    "thin": SquirrelIconThinSharpDuotone,
  },
};

export const SquirrelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
