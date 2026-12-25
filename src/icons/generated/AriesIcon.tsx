import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AriesIconLight as AriesIconLightClassic, AriesIconRegular as AriesIconRegularClassic, AriesIconSolid as AriesIconSolidClassic, AriesIconThin as AriesIconThinClassic } from "../static/classic/a.js";
import { AriesIconLight as AriesIconLightDuotone, AriesIconRegular as AriesIconRegularDuotone, AriesIconThin as AriesIconThinDuotone } from "../static/duotone/a.js";
import { AriesIconLight as AriesIconLightSharp, AriesIconRegular as AriesIconRegularSharp, AriesIconSolid as AriesIconSolidSharp, AriesIconThin as AriesIconThinSharp } from "../static/sharp/a.js";
import { AriesIconLight as AriesIconLightSharpDuotone, AriesIconRegular as AriesIconRegularSharpDuotone, AriesIconThin as AriesIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AriesIconLightClassic,
    "regular": AriesIconRegularClassic,
    "solid": AriesIconSolidClassic,
    "thin": AriesIconThinClassic,
  },
  "duotone": {
    "light": AriesIconLightDuotone,
    "regular": AriesIconRegularDuotone,
    "thin": AriesIconThinDuotone,
  },
  "sharp": {
    "light": AriesIconLightSharp,
    "regular": AriesIconRegularSharp,
    "solid": AriesIconSolidSharp,
    "thin": AriesIconThinSharp,
  },
  "sharp-duotone": {
    "light": AriesIconLightSharpDuotone,
    "regular": AriesIconRegularSharpDuotone,
    "thin": AriesIconThinSharpDuotone,
  },
};

export const AriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
