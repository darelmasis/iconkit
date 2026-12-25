import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SagittariusIconLight as SagittariusIconLightClassic, SagittariusIconRegular as SagittariusIconRegularClassic, SagittariusIconSolid as SagittariusIconSolidClassic, SagittariusIconThin as SagittariusIconThinClassic } from "../static/classic/s.js";
import { SagittariusIconLight as SagittariusIconLightDuotone, SagittariusIconRegular as SagittariusIconRegularDuotone, SagittariusIconThin as SagittariusIconThinDuotone } from "../static/duotone/s.js";
import { SagittariusIconLight as SagittariusIconLightSharp, SagittariusIconRegular as SagittariusIconRegularSharp, SagittariusIconSolid as SagittariusIconSolidSharp, SagittariusIconThin as SagittariusIconThinSharp } from "../static/sharp/s.js";
import { SagittariusIconLight as SagittariusIconLightSharpDuotone, SagittariusIconRegular as SagittariusIconRegularSharpDuotone, SagittariusIconThin as SagittariusIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SagittariusIconLightClassic,
    "regular": SagittariusIconRegularClassic,
    "solid": SagittariusIconSolidClassic,
    "thin": SagittariusIconThinClassic,
  },
  "duotone": {
    "light": SagittariusIconLightDuotone,
    "regular": SagittariusIconRegularDuotone,
    "thin": SagittariusIconThinDuotone,
  },
  "sharp": {
    "light": SagittariusIconLightSharp,
    "regular": SagittariusIconRegularSharp,
    "solid": SagittariusIconSolidSharp,
    "thin": SagittariusIconThinSharp,
  },
  "sharp-duotone": {
    "light": SagittariusIconLightSharpDuotone,
    "regular": SagittariusIconRegularSharpDuotone,
    "thin": SagittariusIconThinSharpDuotone,
  },
};

export const SagittariusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
